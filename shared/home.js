(function () {
  const list = document.getElementById("list");
  (window.WORLDS || []).filter(w => w.status !== "hidden").forEach(w => {
    const open = w.status === "open";
    const li = document.createElement("li"), box = document.createElement(open ? "a" : "div");
    li.style.setProperty("--c", w.color || "#888");
    if (open) box.href = w.path;
    const add = (tag, text) => { if (!text) return; const e = document.createElement(tag); e.textContent = text; box.append(e); };
    add("h2", w.title); add("p", w.line); add("p", open ? w.genre : w.genre + ", 설정집 준비 중");
    li.append(box); list.append(li);
  });
})();
