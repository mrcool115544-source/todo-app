async function addTask() {

   const input = document.getElementById('taskInput');

   const task = input.value;

   const response = await fetch('/add', {

      method: 'POST',

      headers: {
         'Content-Type': 'application/json'
      },

      body: JSON.stringify({
         title: task
      })
   });

   const data = await response.json();

   if(data.success){
      alert("Task Saved");
   } else {
      alert("Database Save Failed");
   }

   input.value = '';
}