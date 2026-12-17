import {  Provider } from "react-redux";
import { store } from "./store";
import ConcertPage from "./page/ConcertPage";
import { Toaster } from "react-hot-toast";
const App = () => {
    return (
        <Provider store ={store}>
            <Toaster
                position="top-right"
                reverseOrder={false}
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: "#333",
                        color: "#fff",
                    },
                }}
            />
            <ConcertPage />
        </Provider>
    )
}

export default App