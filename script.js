class randomizerObject{
    constructor(){
    }
    randomizer(list){
        let ARRAY_AMOUNT = list.length;
        let listRandom = [];
        let CURRENT_ITEM;

        for(let i = ARRAY_AMOUNT-1; i >= 0;i--){
            CURRENT_ITEM = this.pickAnItemIndex(list);
            listRandom.push(list[CURRENT_ITEM]);
            this.removeAnItem(list, CURRENT_ITEM);
        } 
        return listRandom;
    }
    pickAnItemIndex(list){
        let ARRAY_AMOUNT = list.length;
        let CURRENT_NUMBER = 0;
        CURRENT_NUMBER = Math.floor(Math.random() * (ARRAY_AMOUNT-0) +0);

        return CURRENT_NUMBER;
    }
    removeAnItem(list, CURRENT_NUMBER){
        list.splice(CURRENT_NUMBER, 1);
        return list;
    }
    inputSeparator(list){
        let listSeparated;
        listSeparated = list.split(',');
        return listSeparated;
    }
}
class DOMObject{
    constructor(randomizerObject){
        const randomizer = new randomizerObject();
        const formData = document.querySelector('#formInput');
        let list, string, listRandomized;
        //console.log(randomizer.inputSeparator('1,2,3'));
        //console.log(randomizer.randomizer(['A','B','C']));
        formData.addEventListener('submit', (e)=>{
            formInput = new FormData(formData);
            string = formInput.get('inputList');
            list = randomizer.inputSeparator(string);
            listRandomized = randomizer.randomizer(list);
            console.log(listRandomized);
            e.preventDefault();
        });
    }

}

const dom = new DOMObject(randomizerObject);


