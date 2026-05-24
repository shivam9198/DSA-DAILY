/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} headA
 * @param {ListNode} headB
 * @return {ListNode}
 */
var getIntersectionNode = function(headA, headB) {
    let curr = headA;
    let curr2 = headB;
     let seenNode = new Set();;
     while(curr){
        seenNode.add(curr);
        curr = curr.next;
     }  
     while(curr2){
      if(seenNode.has(curr2)){
        return curr2;
      }
      curr2 = curr2.next;
     }
    return null;
};