"use client";

//import DemoModal from "./Components/DemoModal.tsx/page";
import { useState } from "react";
//import NavBar from "./Components/NavBar.tsx/page";
import { Heading } from "./Components/heading";
import { MaxWidthWrapper } from "./Components/max-width-wrapper";

export default function Home() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <section className="relative py-24 sm:py-32 bg-brand-25">
        <MaxWidthWrapper className="text-center">
          <div className="relative mx-auto text-center flex flex-col items-center gap-10">
            <div>
              <Heading>
                <span>Onboarding, minus the busywork</span>
                <br />
                <span className="relative bg-gradient-to-r from-brand-700 to-brand-800 bg-clip-text text-transparent">
                  Delivered to Your Discord
                </span>
              </Heading>
            </div>
            <p><span>PingPanda is the easiet way to manage your details</span></p>
          </div>
        </MaxWidthWrapper>
      </section>
      <section></section>
      <section></section>
      <section></section>
    </>
  );
}
