const changeStatus = document.querySelectorAll("[buttonchangestt]");
if(changeStatus){
    const form = document.querySelector("#form-change-status");
    if(form){
        const path = form.getAttribute("data-path");
        changeStatus.forEach(button => {
            button.addEventListener('click', () => {
                const status = button.getAttribute("datastatus");
                const id = button.getAttribute("dataid");
                const change = status == "active" ? "inactive" : "active";
                const action  = `${path}/${change}/${id}?_method=PATCH`;
                console.log(action)
                form.action = action;
                form.submit();
            })        
        })        
    }
}
const buttonDelete = document.querySelectorAll("[button-delete]");
if(buttonDelete.length > 0){
    const formdelete = document.querySelector("#form-delete-item")
    const path = formdelete.getAttribute("data-path")
    //console.log(path)
    buttonDelete.forEach(button => {
        button.addEventListener("click",() => {
            const isConfirm = confirm("A U Sure? Delete?");
            if(isConfirm){
                const id = button.getAttribute("data-id");
                const action = `${path}/${id}?_method=PATCH`;
                //console.log(action)
                formdelete.action = action;
                formdelete.submit()
            }    
        })
    })
}
