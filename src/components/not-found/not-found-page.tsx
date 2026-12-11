"use client";

import { NetunoParticleMark } from "@/components/fx/netuno-particle-mark";
import { ShaderBackground } from "@/components/fx/shader-background";
import { OutlineButton, PrimaryButton } from "@/components/ui/buttons";
import { siteConfig } from "@/lib/site";

export function NotFoundPage() {
  const digitClassName = "text-gradient text-[clamp(120px,22vw,300px)] font-semibold leading-none tracking-[-0.08em]";

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28">
      <ShaderBackground variant="light" intro />
      <div className="container-x relative w-full text-center">
        <div className="surge flex items-center justify-center" aria-label="404">
          <span className={digitClassName}>4</span>
          <NetunoParticleMark
            className="-mx-[4vw] h-[clamp(200px,30vw,380px)] w-[clamp(240px,40vw,520px)] shrink-0"
            scale={0.62}
          />
          <span className={digitClassName}>4</span>
        </div>
        <h1
          className="surge mt-2 text-[clamp(30px,3.4vw,44px)] font-semibold tracking-[-0.03em]"
          style={{
            animationDelay: ".3s",
          }}
        >
          Esta página saiu de órbita.
        </h1>
        <p
          className="surge mx-auto mt-4 max-w-[440px] text-[17px] leading-relaxed text-ink-muted"
          style={{
            animationDelay: ".45s",
          }}
        >
          O endereço pode ter mudado ou não existe mais. Que tal voltar para o início?
        </p>
        <div
          className="surge mt-10 flex flex-wrap justify-center gap-3"
          style={{
            animationDelay: ".6s",
          }}
        >
          <PrimaryButton to="/" size="lg" arrow={false}>
            Voltar para o início
          </PrimaryButton>
          <OutlineButton to="/contato" size="lg">
            {siteConfig.cta}
          </OutlineButton>
        </div>
      </div>
    </section>
  );
}
