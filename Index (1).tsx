import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Leaf, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const banners = [
  {
    title: "Projeto Raízes e Escamas",
    subtitle: "Conhecendo a fauna e flora local através da educação ambiental",
    gradient: "from-[hsl(213,78%,23%)] via-[hsl(213,78%,30%)] to-[hsl(138,35%,45%)]",
  },
  {
    title: "Nossa Horta Escolar",
    subtitle: "Alunos cultivando saúde e aprendizado na prática",
    gradient: "from-[hsl(138,35%,40%)] via-[hsl(138,30%,50%)] to-[hsl(213,78%,28%)]",
  },
  {
    title: "Sala de Leitura",
    subtitle: "Um espaço dedicado ao conhecimento e à imaginação",
    gradient: "from-[hsl(218,45%,50%)] via-[hsl(218,50%,40%)] to-[hsl(213,78%,20%)]",
  },
];

const quickLinks = [
  {
    title: "Projetos",
    description: "Conheça as iniciativas que transformam nossa escola",
    icon: Leaf,
    path: "/projetos",
  },
  {
    title: "Quem Somos",
    description: "Nossa história, missão e equipe dedicada",
    icon: Users,
    path: "/quem-somos",
  },
  {
    title: "Sucesso Acadêmico",
    description: "Alunos aprovados em universidades de destaque",
    icon: BookOpen,
    path: "/sucesso-academico",
  },
];

const Index = () => {
  return (
    <div>
      {/* Hero Carousel */}
      <section className="relative">
        <Carousel
          className="w-full"
          opts={{ loop: true }}
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: false })]}
        >
          <CarouselContent>
            {banners.map((banner, i) => (
              <CarouselItem key={i}>
                <div
                  className={`relative h-[500px] md:h-[650px] flex items-center justify-center bg-gradient-to-br ${banner.gradient}`}
                >
                  <div className="text-center px-4 max-w-3xl mx-auto">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-montserrat text-primary-foreground mb-4 animate-fade-in drop-shadow-lg">
                      {banner.title}
                    </h1>
                    <p className="text-lg md:text-xl text-primary-foreground/90 font-montserrat animate-fade-in drop-shadow-md" style={{ animationDelay: "0.2s" }}>
                      {banner.subtitle}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 bg-card/80 border-0 hover:bg-card" />
          <CarouselNext className="right-4 bg-card/80 border-0 hover:bg-card" />
        </Carousel>
      </section>

      {/* Welcome */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-bold font-montserrat text-primary mb-6">
            Bem-vindo à Nossa Escola
          </h2>
          <p className="text-muted-foreground leading-relaxed text-base md:text-lg font-montserrat">
            Somos uma escola pública em Seropédica, RJ, comprometida com a formação integral dos nossos alunos.
            Através de projetos inovadores, infraestrutura acolhedora e uma equipe dedicada, construímos
            diariamente um ambiente de aprendizado que transforma vidas e prepara nossos estudantes para o futuro.
          </p>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold font-montserrat text-primary text-center mb-12">
            Explore Nossa Escola
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {quickLinks.map((item) => (
              <Link key={item.path} to={item.path}>
                <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full border-border/50 bg-card">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-montserrat font-bold text-lg text-card-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground font-montserrat mb-4">{item.description}</p>
                    <div className="flex items-center gap-1 text-primary text-sm font-medium font-montserrat group-hover:gap-2 transition-all">
                      Saiba mais <ArrowRight className="h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold font-montserrat text-primary-foreground mb-4">
            Venha nos conhecer!
          </h2>
          <p className="text-primary-foreground/80 font-montserrat mb-8 max-w-xl mx-auto">
            Agende uma visita e descubra tudo que nossa escola tem a oferecer para a educação do seu filho.
          </p>
          <Button asChild size="lg" variant="secondary" className="font-montserrat font-semibold">
            <Link to="/contato">Entre em Contato</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
