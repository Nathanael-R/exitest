import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <section className="py-6 md:py-24">
      <div className="flex justify-between">
        <div className="">
          <h3 className="text-2xl font-bold mb-4">Join our newsletter</h3>
          <p className="text-muted-foreground mb-8">
            Keep up to date with everything from Adri
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-white/20 md:min-w-96"
            required
          />
          <Button
            type="submit"
            className=""
          >
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
