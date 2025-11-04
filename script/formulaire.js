export default class Formulaire{

    // Définition du constructeur

    constructor(id) {
        this.id = id;
        this.formulaireHtml = document.getElementById(this.id);
        this.formdata = new FormData(this.formulaireHtml);
        this.answers = new Array();
    }

    getDiv(id){
        return document.getElementById(id).parentNode;
    }

    getElement(id){
        return document.getElementById(id);
    }

    // Méthode permettant de masquer un élément sans animation 

    maskChamp(id){
        this.getDiv(id).classList.add('masque');
        this.getElement(id).required = false;

    }

    // Méthode permettant d'afficher le champ 

    showChamp(id){
        this.getDiv(id).classList.remove('disp');
        this.getDiv(id).classList.add('app');
        this.getElement(id).required = true;
    }

    // Méthode permettant de masquer le champ avec animation 

    hideChamp(id){
        this.getDiv(id).classList.remove('app');
        this.getDiv(id).classList.add('disp');
        this.getElement(id).required = false;
    }

    // Méthode pour savoir si un radio est sélectionné

    isSelected(id, value, action, otherAction){
        this.formdata = new FormData(this.formulaireHtml); // pour mettre à jour 
        if (this.formdata.get(id) == value) {
            action();
        }
        else {
            otherAction();
        }
    }

    // Méthode pour récuperer les éléments de chaque input (et les ajouter a answers)

    getAnswers(){
        this.formdata = new FormData(this.formulaireHtml); // pour mettre à jour le formulaire 
        this.formdata.forEach(
            (value, key) =>{
                if(value !="" && value != "on"){
                    this.answers.push[(key, value)];
                }
            }
        )
        return this.answers
    }

    // Méthode pour afficher dans une alerte les résultats

    affAnswers(){
        let chaine = 'Récapitulatif \n\n';
        for (let ligne of this.getAnswers()) {
            chaine += `${ligne [0]} : ${ligne[1]}\n`;
    }
    alert(chaine);
};
}
