export default function AmazonProduct({title , idx}){
let styles = {
    border : "1px",
    borderRadius : "14px",
    padding : "0px 10px 0px 10px",
    marginBottom : "15px", 
    marginLeft : "10px",
    width : "200px",
    height : "250px",
    gap : "10px"

}
let oldPriceStyle = {
    textDecoration : "line-through"
}
let newPriceStyle = {
    fontWeight : "bold",
    color : "green"
}

    let description = ["1000 DPI", "12gb Ram", "RGB Keyboard" , "3Yrs Waraanty"];
    let oldPrice = ["1000" , "25000" , "1500" , "30000"];
    let newPrice = ["800" , "20000" , "1200" , "25000"];
    return(
        <>
        <div style = {styles}>
         <h3>{title}</h3>
         <h5>{description[idx]}</h5>
         <span style = {oldPriceStyle}>{oldPrice[idx]}</span>
         &nbsp; &nbsp;
         <span style = {newPriceStyle}>{newPrice[idx]}</span>
         </div>
        </>
    );
}