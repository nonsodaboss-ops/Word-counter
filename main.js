let sentence = "It is a good day to write code."
console.log("sentence: ", sentence);

//find legnth of sentence
let lengthOfSentence = sentence.length
console.log("length of sentence:",lengthOfSentence)

//find number of words
words = sentence.split(/\s+/) //splits sentence into array of words
noOfWords = words.length    //counts number of words in array
console.log("number of words:",noOfWords)

//find number of vowels
vowels = "aeiouAEIOU"
let count = 0;
for(let char of sentence){  
    if(vowels.includes(char)){  // checks for vowels and 
        count++                     // adds count
    }
}
console.log("number of vowels:", count)