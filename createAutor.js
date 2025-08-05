document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('author-form')
    .addEventListener('submit', function(event) {
    event.preventDefault(); 
    createAuthor();
  });
});
function createAuthor(){
    let authorList = JSON.parse(localStorage.getItem('authors'));
    const nameAuthor =  document.getElementById('name').value;
    const id =document.getElementById('id').value;
    const data = {
        id : id,
        name: nameAuthor
    };
    if(authorList){
        authorList.push(data);
    }
    else{
        authorList = [data];
    }
    localStorage.setItem('authors', JSON.stringify(authorList));
    alert('Author saved successfully.');
}
