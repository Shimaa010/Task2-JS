
      const Btn = document.getElementById('btn');
      const Result = document.getElementById('result');
      Btn.addEventListener('click', function() {
      const name = document.getElementById('name').value;
      const age = document.getElementById('age').value;
      const grade =(document.getElementById('grade').value);

      let status = "";
      let color = "";

      //  using if / else if / else
     
       if (grade>=90 && grade<=100) {
        status = "Excellent";
        color = "#28a745"; 
      } else if (grade>=75 && grade<=89) {
        status = "Very Good";
        color = "#17a2b8"; l
      } else if (grade>=50 && grade<=74) {
        status = "Pass";
        color = "#ffc107"; 
      } else if(grade>=0 && grade<=49) {
        status = "Fail ";
        color = "#dc3545"; 
      }
      else{
        status = "Invalid Grade";
        color = "#5c050e";
      }

    //Increase result 
      Result.style.fontSize = "20px";

      Result.style.color = color;
      Result.innerHTML = `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Grade:</strong> ${grade}</p>
        <p><strong>Status:</strong> ${status}</p>
      `;
    });


