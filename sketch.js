/* ****
Bubble Sort Lab
 References ;  https://www.geeksforgeeks.org/bubble-sort-algorithms-by-using-javascript
 https://processing.org/tutorials/arrays
https://www.youtube.com/watch?v=xli_FI7CuzA

********************************************************************* */
let list = [83, 56, 39, 89, 46, 50, 20, 96, 51, 31, 64, 37, 7, 54, 26, 69, 72, 15, 44, 92, 38, 29, 61, 22, 67];
let sorted
sorted = false//flag so that it only goes through it once



function setup() {
if (!sorted) { //only iterate if it is not already fully sorted
    for (let i =0; i < list.length - 1; i++) { //outer loop length of list
      for (let j = 0; j < list.length - i - 1; j++) {// for all of the length of the list inner loop
        if (list[j]> list[j+1]) { //if the leftmost is larger we must swap
          //swap the elements of the list:
          //if out of order, we swap. swap is variable used to keep track
          let swap = list[j]
          list[j] = list[j + 1];
          list[j + 1] = swap;
        }
      }
    }
  sorted = true
         }




  
print(list);
}
   