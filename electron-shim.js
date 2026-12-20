// Reemplaza la File System Access API del navegador por acceso nativo (Electron)
(function () {
  if (!window.nativeFS) return;
  const fs = window.nativeFS;
  const baseName = p => String(p).split(/[\\/]/).filter(Boolean).pop() || String(p);
  const err = (name, msg) => { const e = new Error(msg); e.name = name; return e; };

  function fileHandle(dir, name) {
    return {
      kind: 'file', name,
      async getFile() {
        const r = await fs.read(dir, name);
        if (!r.ok) throw err('NotFoundError', r.error);
        return { name, size: r.size, lastModified: r.mtime, text: async () => r.text };
      },
      async createWritable() {
        let buf = '';
        return {
          write: async d => { buf += (typeof d === 'string' ? d : String(d)); },
          close: async () => {
            const r = await fs.write(dir, name, buf);
            if (!r.ok) throw err('NotAllowedError', r.error);
          }
        };
      }
    };
  }
  function dirHandle(dir) {
    return {
      kind: 'directory', name: baseName(dir), path: dir,
      queryPermission: async () => 'granted',
      requestPermission: async () => 'granted',
      async *values() {
        const items = await fs.list(dir);
        for (const it of items) yield fileHandle(dir, it.name);
      },
      async getFileHandle(name, opts) {
        if (!(opts && opts.create) && !(await fs.exists(dir, name)))
          throw err('NotFoundError', 'Archivo no encontrado: ' + name);
        return fileHandle(dir, name);
      },
      async removeEntry(name) {
        const r = await fs.remove(dir, name);
        if (!r.ok) throw err('NotFoundError', r.error);
      }
    };
  }

  // Electron no soporta window.prompt(): se reemplaza por un diálogo propio.
  if (window.nativeDialog) {
    window.prompt = function (message, def) { return window.nativeDialog.prompt(message, def); };
  }
  let busy = false;
  window.showDirectoryPicker = async function () {
    if (busy) throw err('AbortError', 'Selector ya activo');
    busy = true;
    try {
      const dir = await fs.pickDir();
      if (!dir) throw err('AbortError', 'Cancelado');
      return dirHandle(dir);
    } finally { busy = false; }
  };
})();
