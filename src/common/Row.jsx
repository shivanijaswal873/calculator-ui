export default function Row({title,sub,amount}){
    return(
        <>
            <div className="row">
              <div>
                <div className="title">{title}</div>
                <div className="sub">{sub}</div>
              </div>
              <div className="amount">{amount}</div>
            </div>
        </>
    )
}