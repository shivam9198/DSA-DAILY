var strStr = function(haystack, needle) {
    let m = haystack.length;
    let n = needle.length;
    for(let i=0;i<=m-n;i++){
        // compare the window
        let j=0;
        for(j;j<n;j++){
            if(haystack[i+j]!=needle[j]){
                break;
            }
        }
        if(j==n) return i;
    }
    return -1;
};