async function loadPosts() {
  try {
    const res = await fetch("/api/posts");
    const posts = await res.json();
    const container = document.getElementById("posts");

    if(posts.length === 0) {
      container.innerHTML = `
        <div class="col-12">
          <div class="alert alert-info mb-0">Žádné příspěvky nejsou k dispozici.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = posts.map(p => `
      <article class="col-12 col-lg-10 mx-auto">
        <div class="post card border-0 shadow-sm">
          <div class="card-body p-4">
            <h2 class="h4 card-title mb-3">${p.headline}</h2>
            <p class="card-text mb-3">${p.content}</p>
            <small class="text-secondary">${new Date(p.createdDate || p.date).toLocaleString()}</small>
          </div>
        </div>
      </article>
    `).join("");
  } catch(err) {
    console.error(err);
    document.getElementById("posts").innerHTML = `
      <div class="col-12">
        <div class="alert alert-danger mb-0">Chyba při načítání příspěvků.</div>
      </div>
    `;
  }
}

loadPosts();
