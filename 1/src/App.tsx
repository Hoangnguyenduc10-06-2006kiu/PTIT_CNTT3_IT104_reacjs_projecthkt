import Headerr from "./components/Headerr";
import Mainn from "./components/Mainn";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "./components/Footer";
export default function App() {
  return (
    <div>
      <div >
        <Headerr></Headerr>
      </div>
      <hr />
      <Mainn></Mainn>
      <hr />
      <Footer></Footer>
    </div>
  );
}
