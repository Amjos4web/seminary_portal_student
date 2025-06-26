import { emptyUserStore } from "./user";

export const STORE = {
    USER:"user",
}

export function emptyStore(whichStore=[]){
    
    if(whichStore.length < 1){
        emptyUserStore();
        return;
    }

    for(let i = 0; i < whichStore.length; i++){
        switch(whichStore[i]){
            case STORE.USER:
                emptyUserStore();
            break;
        }//end switch
    }//end for loop
}//end function