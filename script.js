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
}

const randomizer = new randomizerObject();

console.log(randomizer.randomizer(['A','B','C']));

