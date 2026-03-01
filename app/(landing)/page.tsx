"use client";

import { Heading } from "../../Components/heading";
import { MaxWidthWrapper } from "../../Components/max-width-wrapper";
import { Check } from "lucide-react";
import { ShinyButton } from "../../Components/shiny-button";
export default function Home() {
  return (
    <>
      <section className="relative py-24 sm:py-32 bg-brand-25">
        <MaxWidthWrapper className="text-center">
          <div className="relative mx-auto text-center flex flex-col items-center gap-10">
            <div>
              <Heading>
                <span>Onboarding simplified. Productivity amplified.</span>
                <br />
                <span className="relative bg-gradient-to-r from-brand-700 to-brand-800 bg-clip-text text-transparent">
                  From Day One to Done Right.
                </span>
              </Heading>
            </div>
            <p className="text-base/7 text-gray-600 max-w-prose text-center text-pretty">
              Onboardly is the easiest way to manage enterprise onboarding at scale. {" "}
              <span className="font-semibold text-gray-700">
              AI-generated training, manager-approved content, and real-time progress tracking.
              </span>{" "}
              Built for modern, global teams.  
            </p>
            <ul className="space-y-2 text-base/7 text-gray-600 text-left flex flex-col items-start">
              {[
                "From docs to training, instantly",
                "Secure onboarding built for scale",
                "Full visibility into team readiness",
              ].map((item, index) => (
                <li key={index} className="flex gap-1.5 items-center text-left">
                  <Check className="size-5 shrink-0 text-brand-700" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="w-full max-w-80">
              <ShinyButton
                href="/sign-up"
                className="relative z-10 h-14 w-full text-base shadow-lg transition-shadow duration-300 hover:shadow-xl"
              >
                Start For Free Today
              </ShinyButton>
            </div>
          </div>
        </MaxWidthWrapper>
      </section>
      <section></section>
      <section></section>
      <section></section>
    </>
  );
}
