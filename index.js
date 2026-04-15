// Fetch posts and display them
async function getPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const posts = await response.json();
        displayPosts(posts);
    } catch (error) {
        console.log("Error fetching posts:", error);
    }
}

function displayPosts(posts) {
    const postList = document.getElementById("post-list");

    posts.forEach(post => {
        const li = document.createElement("li");

        const title = document.createElement("h1");
        title.textContent = post.title;

        const body = document.createElement("p");
        body.textContent = post.body;

        li.appendChild(title);
        li.appendChild(body);
        postList.appendChild(li);
    });
}

getPosts();