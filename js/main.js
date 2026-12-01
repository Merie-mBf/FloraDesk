const btnOvrt=document.getElementById("btn-ouverte");
const btnFrm=document.getElementById("btn-fermer");

btnOvrt.addEventListener('click', () => {
    dialog.showModal();
});
btnFrm.addEventListener('click', () => {
    dialog.close();
});
