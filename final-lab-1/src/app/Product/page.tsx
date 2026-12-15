import Header from "../components/Header";
import MyFooter from "../components/MyFooter";

export default function ProductPage(){
    return(
        <div className="container">
            <Header></Header>

            <div>
                <table className="table-style">
                    <tr>
                        <th>Seriel No.</th>
                        <th>Product Name</th>
                        <th>Product Quantity</th>
                    </tr>
                    <tr>
                        <td>1</td>
                        <td>Laptop</td>
                        <td>10</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Mouse</td>
                        <td>12</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>Keyboard</td>
                        <td>4</td>
                    </tr>
                </table>
            </div>
            <MyFooter></MyFooter>
        </div>
    )
}