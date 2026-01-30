export default function Input({label , icon }){
    return(
        <>
         <label>{label}</label>
          <div className="input-box">
            <span>{icon}</span>
            <input placeholder="0" />
          </div>
        </>
    );
}