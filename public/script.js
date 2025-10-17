async function loadPosts() {
  try {
    const res = await fetch("/api/posts");
    const posts = await res.json();
    const container = document.getElementById("posts");

    if(posts.length === 0) {
      container.innerHTML = "<p>Žádné příspěvky nejsou k dispozici.</p>";
      return;
    }

    container.innerHTML = posts.map(p => `
      <div class="post">
        <h2>${p.title}</h2>
        <p>${p.content}</p>
        <small>${new Date(p.date).toLocaleString()}</small>
      </div>
    `).join("");
  } catch(err) {
    console.error(err);
    document.getElementById("posts").innerHTML = "<p>Chyba při načítání příspěvků.</p>";
  }
}

loadPosts();
