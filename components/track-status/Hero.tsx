import Container from "@/components/layout/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-900 to-indigo-700 py-24">
      <Container>
        <div className="text-center text-white">
          <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur">
            PAN APPLICATION
          </span>

          <h1 className="mt-6 text-4xl font-bold">
            Track Your PAN Status
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
            Enter your Application ID or Registered Mobile Number to
            check the current status of your PAN application.
          </p>
        </div>
      </Container>
    </section>
  );
}