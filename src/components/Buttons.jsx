function Buttons(){
const [count, setCount] = useState(0);


  return(
   <div>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>



   </div>



  );




}
export default Buttons;