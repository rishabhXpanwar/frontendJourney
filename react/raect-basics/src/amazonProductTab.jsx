import AmazonProduct from "./amazonProduct.jsx"

export default function AmazonProductTab(){
    let styles = {
        display : "flex",
        flexWrap : "wrap",
        justifyContent : "centre",
        alignItems : "centre"
    }
    return (
        <>
        <div style = {styles}>
        <AmazonProduct title="Gaming Mouse" idx = {0}/>
        <AmazonProduct title = "Samsung s23" idx = {1}/>
        <AmazonProduct title = "Mechanical Keyboard" idx = {2}/>
        <AmazonProduct title = "AC" idx = {3}/>
        </div>
        </>
    )
}