import Header from "../components/header";
import React from "react";
import User from "../components/currentUser";
import HomeBody from "../components/homeBody";
import CreateNewBttn from "../components/createNew.Bttn";

function HomePage() {
    return (
        <div>
            <Header/>
            <main className="p-5 bg-black text-white min-h-screen">
                <div className="flex items-center justify-between">
                    <h2>Welcome to Huddle</h2>
                    <User />
                </div>
                <section className="mt-10 items-center flex justify-center">
                    <HomeBody />
                    <CreateNewBttn />
                </section>
            </main>
        </div>
    )
}

export default HomePage;