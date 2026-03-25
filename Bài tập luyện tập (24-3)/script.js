let movies = [
    { 
    id: Date.now(),  
    title: "Dune: Part Two", 
    description: "Phim khoa học viễn tưởng đỉnh cao, hình ảnh đẹp mê ly"
    },

    {
    id: Date.now(),
    title: "Avatar: The Way of Water",
    description: "Siêu phẩm khoa học viễn tưởng với cảnh quan đại dương hùng vĩ và kỹ xảo tuyệt đẹp"
    },

]



const form = document.getElementById("form-listMovie");

let inputTitle = document.getElementById("input-title");
let textareaDescribe = document.getElementById("textarea-describe");

const btnSave = document.getElementById("btn-save");
const btnDeteteAll = document.getElementById("btn-delete-all");


btnSave.addEventListener("click", (e) => {
    e.preventDefault();

    const title = inputTitle.value.trim();
    const description = textareaDescribe.value.trim();

    if(title == ""){
        alert("Tiêu đề không được để trống!");
        return;
    }
    if(description == ""){
        alert("Mô tả không được để trống!");
        return;
    }

    const movie = { 
        id: Date.now(),
        title,
        description,
    }

    movies.push(movie);
    localStorage.setItem("movieWishlist", JSON.stringify(movies));
    alert("✅ Đã lưu phim thành công!")
    renderMovies();

    inputTitle.value = "";
    textareaDescribe.value = "";
});


let container = document.getElementById("container")
const totalMovies = document.getElementById("total-movie");

const renderMovies = () => {
    container.innerHTML = "";
    movies = JSON.parse(localStorage.getItem("movieWishlist")) || movies;

    movies.forEach(movie => {
        let article = document.createElement("article");
        article.classList.add("card-movie");

        article.innerHTML = `
            🎥
            <p><strong>${movie.title}</strong></p>
            <p>${movie.description}</p>
        `;
        container.appendChild(article);
    });
    totalMovies.innerHTML = `Danh sách của bạn(${movies.length})`;
};
renderMovies();

btnDeteteAll.addEventListener("click", () => {

    if(confirm("Bạn có chắc muốn xóa tất cả không?")){
        localStorage.removeItem("movieWishlist");
        renderMovies();
    }
});