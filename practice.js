const StudentData =  {
    Name : "Mary Amaka",
    age: "17 years old",
    address: {
    city : "Ibadan",
    location: "Sango"},
};

console.log (StudentData?.Name)
console.log (StudentData?.address.city)

console.log(`${StudentData.Name} is a ${StudentData?.age} girl`)


    