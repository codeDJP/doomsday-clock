import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CountdownClock } from "@/components/countdown-clock";
import { ScrollFadeIn } from "@/components/scroll-fade-in";
import { ExternalLink } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const apparelImage = PlaceHolderImages.find(img => img.id === "doom-apparel");

  return (
    <main className="flex flex-col items-center w-full min-h-screen overflow-x-hidden">
      <div className="w-full h-screen flex flex-col items-center justify-center p-4 relative text-center bg-background">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
              backgroundImage: `
                  radial-gradient(circle at 25% 30%, hsl(var(--primary)) 0%, transparent 35%),
                  radial-gradient(circle at 75% 70%, hsl(var(--accent)) 0%, transparent 35%)
              `,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background"></div>
        
        <div className="relative z-10 flex flex-col items-center space-y-8">
            <ScrollFadeIn>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline tracking-tighter text-center text-foreground">
                    Doctor Doom's Arrival is Imminent
                </h1>
                <p className="max-w-2xl mx-auto text-lg text-muted-foreground mt-4">
                    The clock is ticking. Prepare for a new era of dominance.
                </p>
            </ScrollFadeIn>
            <ScrollFadeIn delay="delay-200">
                <CountdownClock />
            </ScrollFadeIn>
        </div>
      </div>
      
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-32 my-24">
        
        <ScrollFadeIn delay="delay-300">
          <section className="flex flex-col items-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-headline font-bold tracking-tight">DOOMSDAY CLOCK from MARVEL</h2>
            <div className="w-full max-w-4xl aspect-video rounded-lg overflow-hidden shadow-2xl shadow-primary/20 border border-border">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/f17J3AXVK5w"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </section>
        </ScrollFadeIn>

        <ScrollFadeIn>
          <section className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-headline font-bold tracking-tight">The <span className="text-brandMaroon">Doomsday</span> Vision</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                <a href="https://doomsday.lk" target="_blank" rel="noopener noreferrer" className="font-bold text-foreground hover:text-accent transition-colors text-brandMaroon">Doomsday.lk</a> is a premium Sri Lankan clothing brand that captures the essence of global pop culture, inspired by iconic figures like Doctor Doom. We craft high-quality global streetwear for those who dare to make a statement.
              </p>
              <Button asChild className="mt-6" size="lg" variant="outline">
                <a href="https://doomsday.lk" target="_blank" rel="noopener noreferrer">
                  Explore The Brand
                  <ExternalLink className="ml-2" />
                </a>
              </Button>
            </div>
            <div className="w-full aspect-square bg-card rounded-lg flex items-center justify-center p-8 shadow-lg relative overflow-hidden order-1 md:order-2">
                {apparelImage && (
                  <Image 
                      src={apparelImage.imageUrl}
                      alt={apparelImage.description}
                      fill
                      className="object-cover opacity-20"
                      data-ai-hint={apparelImage.imageHint}
                  />
                )}
                <p className="relative text-5xl md:text-6xl font-black text-brandMaroon tracking-wider">DOOMSDAY</p>
            </div>
          </section>
        </ScrollFadeIn>

        <ScrollFadeIn>
          <section className="text-center bg-card p-8 md:p-12 rounded-xl shadow-2xl shadow-primary/10">
            <h2 className="text-3xl md:text-4xl font-headline font-bold tracking-tight">A New Cultural Hub</h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              This countdown is just the beginning. <a href="https://clock.doomsday.lk" className="font-bold text-accent hover:underline">clock.doomsday.lk</a> is evolving into a cultural hub for enthusiasts of Doctor Doom, Marvel, and cutting-edge streetwear. Stay tuned for exclusive content and community features.
            </p>
            <Button asChild className="mt-6" size="lg">
              <a href="https://clock.doomsday.lk" target="_blank" rel="noopener noreferrer">
                Visit The Hub
                <ExternalLink className="ml-2" />
              </a>
            </Button>
          </section>
        </ScrollFadeIn>

      </div>

      <footer className="w-full py-8 border-t border-border mt-16">
        <div className="text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Doomsday.lk. All rights reserved.</p>
          <p className="mt-1">Inspired by Marvel. Not affiliated with Marvel Entertainment, LLC.</p>
        </div>
      </footer>
    </main>
  );
}
