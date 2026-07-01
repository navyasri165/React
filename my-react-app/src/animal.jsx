function Hello()
{
    return (
            <p style={{textAlign:"left"}}>Hello</p>
        );
}
function Galaxy(props){
     return(
       <div style={{
            textAlign:"left"
        }}>
        <h4>Name:{props.name}</h4>
        <h4>process:{props.process}</h4>
         </div>
     );
}
 function Star()
 {
    return(
        <>
        <Galaxy
         name="Sun"
        process="Nuclear Fission and Fusion"></Galaxy>
        </>
    );
 }
 function Summary(props){
    return(
         <p style={{textAlign:"justify"}}> Aspiring tech professional seeking a position in an MNC with strong knowledge of X, Y, and Z skills.
             Passionate about learning new technologies, solving problems, and developing innovative solutions.
             Possesses good analytical, communication, 
             and teamwork abilities with a commitment to continuous growth 
             and delivering high-quality results.</p>
    );
 }
 function Anamitor (){
    return(
      <summary job="Anamitor"
      company="Garena"
      skill1="unreal Engine"
      skill2="Blender"
      skill3="Coding like css,html,javascript"></summary>
    );
 }
function animal() {
    return (
       <>
       <h1>Animals</h1>
       <div style={{display:"flex",gap:"20px"}}>
        <p
        style={{textAlign:"justify"}}
        >
            In 1924, Hidesaburō Ueno, an agricultural science professor at Tokyo Imperial University, adopted a golden-brown Akita puppy and named him Hachi. The two formed an incredibly tight bond. Every morning, Hachikō would walk with Professor Ueno to the Shibuya train station. When the workday ended, the devoted dog would return to the station right on time to greet his master as he got off the train.
        </p>
        <img 
        style={{width:100}}
        src="https://i.pinimg.com/736x/7c/5d/93/7c5d9348e5bf8a0fec9a7162155d66dd.jpg" alt="Dog" />
       </div>
       <Hello></Hello>
        <Star> </Star>
        <Anamitor ></Anamitor>
     </>  
       
    );
}
export default animal;