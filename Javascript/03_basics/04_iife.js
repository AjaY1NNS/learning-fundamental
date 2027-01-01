// IIFE (Immidiate Invoked Funcation Execution)

// why be use IIFE for saving from the globle scope pollution.

// Named IIFE
(function connection(){
	console.log("Database Connected.");
})();


(()=>{
	console.log("Database Connected");
})();

((dbName)=>{
	console.log(`${dbName} Database Connected.`);
})("MYSQL");