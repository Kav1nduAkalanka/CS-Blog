import vnCover from '../assets/images/blog/sasindi-vietnam/cover.jpg'
import vnIntro from '../assets/images/blog/sasindi-vietnam/intro.jpg'
import vnTeaching from '../assets/images/blog/sasindi-vietnam/ch1.jpg'
import vnCafe from '../assets/images/blog/sasindi-vietnam/ch2.jpg'
import vnExploring from '../assets/images/blog/sasindi-vietnam/ch3.jpg'
import vnFriends from '../assets/images/blog/sasindi-vietnam/ch4.jpg'
import vnAvatar from '../assets/images/blog/sasindi-vietnam/avatar.jpg'

/*
 * Published stories, shown while Supabase is not configured.
 * Content uses the same shape the admin editor produces (<h2> chapters, <img>
 * photos, <blockquote> quotes) so the story layout reads it the same way.
 */

const img = (src: string, alt: string) => `<img src="${src}" alt="${alt}">`

export const STATIC_BLOG_POSTS = [
  {
    id: '1',
    title: 'My Volunteering Journey in Vietnam',
    excerpt:
      'Six weeks in Vietnam, countless memories and lessons for a lifetime. A journey of volunteering, exploring new cultures, making friendships and growing beyond my comfort zone. ❤️',
    content: [
      img(vnIntro, 'An alley full of hanging plants and woven lamps'),
      "<p>Six weeks in Vietnam, and honestly, I don't think I could have asked for a better experience. What started as an opportunity to volunteer in another country turned into one of the best experiences of my life. It was not just about travelling to a new country, but about meeting new people, experiencing a completely different culture, stepping out of my comfort zone and learning so much about myself along the way.</p>",
      '<h2>Teaching in Ho Chi Minh City</h2>',
      img(vnTeaching, 'A selfie in the classroom, with students working on their worksheets'),
      "<p>I went to Ho Chi Minh City through AIESEC's Global Volunteer programme, where I had the opportunity to teach and interact with students aged 17 and above. We discussed different topics such as motivation, discipline, time management, university life, self-learning and many other things that young people could relate to. I always wanted the sessions to be more than just me standing in front of a class and teaching. I wanted the students to share their own thoughts, ask questions and have proper conversations with me.</p>",
      '<p>One thing I really loved was how much I got to learn from the students as well. Even though we came from completely different backgrounds and cultures, we had so many similar experiences, struggles and dreams. It was amazing to see how a simple discussion could turn into a meaningful conversation. I went there thinking I would be the one sharing knowledge, but I ended up learning just as much from them.</p>',
      '<h2>Finding my feet</h2>',
      img(vnCafe, 'At a café counter, with motorbikes on the busy street outside'),
      '<p>Of course, living in a different country for six weeks came with its own challenges. Everything was new, from the surroundings and food to the people and their way of life. I had to adjust, communicate with people from different backgrounds and become more independent. There were definitely moments when things felt unfamiliar, but those were also the moments that helped me grow the most.</p>',
      '<h2>More than volunteering</h2>',
      img(vnExploring, 'Four friends on the steps of a columned building'),
      '<p>And Vietnam was not just about volunteering! I got to explore so many beautiful places, try different Vietnamese food, experience their culture and make friends from different parts of the world. Some of my favourite memories are the random conversations, exploring new places together, laughing over the smallest things and all the little moments that made those six weeks so special. I went there knowing very few people, but came back with friendships that I will always be grateful for.</p>',
      '<h2>What it taught me</h2>',
      img(vnFriends, 'Friends squeezed into one selfie by the window'),
      "<p>If there is one thing this experience taught me, it is that sometimes you just have to say YES to opportunities even when you don't know exactly what to expect. I became more confident, independent and comfortable with meeting new people. I also realised how important it is to be open-minded and willing to understand different perspectives.</p>",
      "<p>Most importantly, this experience changed the way I look at volunteering. It is not always about doing something big or changing someone's life completely. Sometimes, it is about sharing what you know, making someone smile, encouraging them to think differently or simply being there to listen.</p>",
      '<p>I went to Vietnam hoping to make a small difference, but I came back with so much more than I expected. Six weeks, countless memories, amazing friendships and lessons that I will carry with me for a lifetime.</p>',
      '<p>Definitely one of those experiences I wish I could live all over again! ❤️</p>',
    ].join(''),
    category: 'Exchange Experiences',
    cover_image_url: vnCover,
    author_name: 'Sasindi Jayasuriya',
    author_avatar_url: vnAvatar,
    read_time: 4,
    status: 'published',
    published_at: '2026-12-02T19:58:47.000+05:30',
    created_at: '2026-12-02T19:58:47.000+05:30',
    updated_at: '2026-12-10T00:00:00.000Z',
    created_by: null,
  },
] as const
