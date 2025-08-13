let str = "Was it\\ a rat I saw?"


function validPalindrom(){
    let sortStr = str.replace(/[\[\]\{\}\\?:#.@_" ',-]/g,'').toLowerCase()
    let start = 0
    let end = sortStr.length - 1
    console.log(sortStr);
    
    for(;start < end; start++, end--){
        if(sortStr[start] != sortStr[end]){
            return false
        }
    }
    return true
}
validPalindrom()
dsd = validPalindrom()
console.log(dsd);



