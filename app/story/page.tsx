import { courses } from "@/data/content";
import { MaskedHero } from "@/components/masked-hero";
import { ScrollFade, TypeQuote } from "@/components/motion";

export default function StoryPage() {
  return (
    <>
      <MaskedHero
        lines={["Story"]}
        image="/media/story/landing-story.png"
        cue
        label="Story"
      />
      <section className="meal-intro">
        <p>The Five Course Meal</p>
        <img src="/media/story/i-love-you-dude-let-it-rip.jpg" alt="Handwritten note: I love you dude. Let it rip." />
      </section>
      {courses.map((course) => (
        <ScrollFade key={course.id}>
          <article className={`course ${course.navy === "left" ? "is-flip" : ""}`}>
            <div className="course-banner">
              <img src={course.image} alt="" />
              <h2>{course.title}</h2>
            </div>
            <div className="course-body">
              <div className="course-copy">
                <p>{course.text}</p>
              </div>
              <div className="course-navy">
                <TypeQuote text={`“${course.quote}”`} />
              </div>
            </div>
          </article>
          {course.after ? <img className="intersection" src={course.after} alt={course.afterAlt} /> : null}
        </ScrollFade>
      ))}
      <section className="story-close">
        <img src="/media/story/image-9.jpg" alt="Sydney, Richie, and Carmy standing together" />
        <p>The Bear. 2022–2026</p>
      </section>
    </>
  );
}
