import { ProjectHeroTemplateOne } from "@/features/projects/components/ProjectHeroTemplateOne";
import { ProjectBodyTemplateOne, type ProjectItem } from "@/features/projects/components/ProjectBodyTemplateOne";

export default function PoetryPage() {
  const poetryItems = [
    {
      thumbnail: {
        src: "/images/poetry/backcover.jpeg",
        alt: "Poetry Issue 01",
      },

      caption: "Issue 01",

      bodyText:
        "A",

      secondarySlides: [
        {
          type: "text",
          variant: "poem",
          content: [
            "The collapse, the demise", "the headland knows what is coming", "the arch was too captivating", "the stack forgets it was an arch",
            "I do not remember your death", "Do you really remember something", "If the feelings are hard to recall?", "I just know it left the largest pore",
            "It’s not a vacuum though", "Someday it’s going to be filled with flowers"
          ],
          caption: "who else?",
        },
        {
          type: "text",
          variant: "poem",
          content: "",
          caption: "The Alligator",
        },
      ],
    },
    {
      thumbnail: {
        src: "/images/poetry/backcover.jpeg",
        alt: "",
      },

      caption: "Sonnet experimentation",

      bodyText:
        "After Edna St. Vincent Millay’s 1931 poem Love Is Not All (Sonnet XXX). An experimentation with formal structure - Shakespearean sonnet",

      secondarySlides: [
        {
          type: "text",
          variant: "poem",
          content: [ 
            "Why not pursue the gifts of every art?", "A new affection finds me every day;", "I hope that they will never more depart", "Another love begins, then fades away", " ",
            "It is our nature still to search and yearn,", "To walk the aisles and reach for something more.", "We stoke each flame and marvel as they burn,", "And hunger still for passions held in four.", " ",
            "Love is not all; it is not meat nor drink", "Nor slumber nor a roof against the rain", "Nor yet a floating spar to men that sink", "But still I search by road, through trek and rail", "",
            "The more I find, the further I must roam", "For every flame reveals I’m still not whole."
          ],
          caption: "chase",
        },
      ],
    },
    {
      thumbnail: {
        src: "/images/poetry/backcover.jpeg",
        alt: "",
      },

      caption: "Triolet experimentation",

      bodyText:
        "An experimentation of poetic form with a triolet",

      secondarySlides: [
        {
          type: "text",
          variant: "poem",
          content: [
            "You know you should be unprejudiced;", "The pessimist is more convincing,", "Some say it is cowardice", "You know, you should be unprejudiced.",
            "I say you are brazen faced", "Ponder not without understanding", "You. Know you. Should I be unprejudiced?", "The Pessimist is more convincing"
          ],
          caption: "my pessimist",
        },
      ],
    },
  ] satisfies ProjectItem[];

  return (
    <main>
      <ProjectHeroTemplateOne
        title="Poetry"
        year="2020–2022"
        description="Prose and poetry from writing exercises and experiments."
        disciplines={[
          "Writing",
        ]}
        role="Writer"
        collaborators={[]}
        callout="poems that may or may not be bullshit."
        heroImage={{
          src: "/images/poetry/hero.jpg",
          alt: "",
          objectPosition: "center",
          caption: "",
        }}
        slides={[
          {
            src: "/images/poetry/sob-iss1.jpeg",
            alt: "",
            caption: "Editorial design and publishing",
          },
          {
            src: "/images/poetry/backcover.jpeg",
            alt: "",
            caption: "Photography and art direction",
          },
        ]}
      />

      <ProjectBodyTemplateOne
        title="Poetry"
        year="2020-2022"
        description="Prose and poetry from writing exercises and experiments."
        disciplines={[
          "Writing",
        ]}
        collaborators={[]}
        bodyText="Yeah Yeah"
        items={poetryItems}
      />
    </main>
  );
}