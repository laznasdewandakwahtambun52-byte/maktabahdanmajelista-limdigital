// Supabase Bridge untuk Maktabah & Majelis Ta'lim Digital (Vercel Ready)
(function () {
  const SUPABASE_URL = window.SUPABASE_URL || 'https://xumdxqvkcfwuotzqxuqd.supabase.co';
  const SUPABASE_ANON_KEY = window.SUPABASE_ANON_KEY || 'sb_publishable_2ZzXjw-XsKn4OVjr58C2Ag_yRCN-mNS';
  const STATE_KEY = window.MAKTABAH_STATE_KEY || 'maktabah_sync_v1';

  window.SUPABASE_URL = SUPABASE_URL;
  window.SUPABASE_ANON_KEY = SUPABASE_ANON_KEY;

  async function sbFetch(path, options = {}) {
    const headers = Object.assign({
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    }, options.headers || {});

    const res = await fetch(SUPABASE_URL.replace(/\/+$/, '') + '/rest/v1/' + path, Object.assign({}, options, { headers }));
    if (!res.ok) {
      const txt = await res.text();
      throw new Error('Supabase HTTP ' + res.status + ': ' + txt);
    }
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  window.MaktabahSupabase = {
    url: SUPABASE_URL,
    key: SUPABASE_ANON_KEY,
    async getState(key = STATE_KEY) {
      const rows = await sbFetch(`app_state?key=eq.${encodeURIComponent(key)}&select=key,data,updated_at`);
      if (Array.isArray(rows) && rows.length > 0) return rows[0].data;
      return null;
    },
    async saveState(data, key = STATE_KEY) {
      const body = JSON.stringify({ key, data, updated_at: new Date().toISOString() });
      await sbFetch('app_state?on_conflict=key', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates,return=representation' },
        body
      });
      return { ok: true, success: true, key };
    },
    async listItems(type) {
      const q = type ? `?type=eq.${encodeURIComponent(type)}&order=updated_at.desc` : '?order=updated_at.desc';
      return await sbFetch('maktabah_items' + q);
    },
    async upsertItem(type, item) {
      const id = (item && item.id) ? String(item.id) : (String(type || 'itm').slice(0, 3).toUpperCase() + '-' + Date.now());
      const owner = (item && item.owner) ? String(item.owner) : 'ADMIN';
      const payload = Object.assign({}, item || {}, { id, owner });
      await sbFetch('maktabah_items?on_conflict=id', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates,return=representation' },
        body: JSON.stringify({ id, type, owner, payload, updated_at: new Date().toISOString() })
      });
      return { ok: true, success: true, id, data: payload };
    },
    async deleteItem(id) {
      await sbFetch(`maktabah_items?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
      return { ok: true, success: true };
    }
  };

  // Override MaktabahSync agar sinkronisasi langsung menggunakan Supabase
  window.MaktabahSync = {
    async pull() {
      try {
        const data = await window.MaktabahSupabase.getState(STATE_KEY);
        if (data) {
          localStorage.setItem('maktabah_local_cache_v1', JSON.stringify({ data, updatedAt: new Date().toISOString() }));
          return data;
        }
      } catch (err) {
        console.warn('[MaktabahSync.pull Supabase]', err);
      }
      try {
        const cached = localStorage.getItem('maktabah_local_cache_v1');
        return cached ? (JSON.parse(cached).data || null) : null;
      } catch (_) {
        return null;
      }
    },
    async push(nextData) {
      try {
        return await window.MaktabahSupabase.saveState(nextData, STATE_KEY);
      } catch (err) {
        console.warn('[MaktabahSync.push Supabase]', err);
        return { ok: false, error: err.message };
      }
    }
  };
})();
