const getNewsButton = document.getElementById("get-news-button");
getNewsButton?.addEventListener("click", () => {
    getNews();
});

const newsItemsContainer = document.getElementById("news-display");

function getNews() {
    fetch("/news")
        .then((response) => response.text())
        .then((xmlText) => {
            const xml = new DOMParser().parseFromString(xmlText, "text/xml");

            const items = xml.querySelectorAll("item");

            const newsItems = [...items].map((item) => ({
                title: item.querySelector("title")?.textContent,
                link: item.querySelector("link")?.textContent,
                description: item.querySelector("description")?.textContent,
                date: item.querySelector("pubDate")?.textContent,
                imageURL: item
                    .getElementsByTagName("media:content")[0]
                    ?.getAttribute("url"),
            }));

            newsItems.forEach((item) => {
                const div = document.createElement("div");
                div.setAttribute("class", "news-item");
                div.innerHTML = `
                    <h3 class="news-item__title">${item.title}</h3>
                    ${
                        item.description
                            ? `<p class="news-item__description">${item.description}</p>`
                            : ""
                    }
                        ${
                            item.imageURL
                                ? `<img class="news-item__image" src="${item.imageURL}" alt="${item.title}">`
                                : ""
                        }    
               `;
                if (item.link !== undefined) {
                    const a = document.createElement("a");
                    a.setAttribute("href", item.link);
                    a.setAttribute("class", "plain-link");
                    a.setAttribute("class", "plain-link");
                    a.appendChild(div);
                    newsItemsContainer.appendChild(a);
                    return;
                }
                newsItemsContainer.appendChild(div);
            });
        });
}

setInterval(getNews(), 300_000);
