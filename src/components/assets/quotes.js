const quotes = [
 {
    "index": 1,
    "quote": "Work like Hell Everyday MFs",
    "person": "Satyam Kumar Jha"
  },
  {
    "index": 2,
    "quote": "The future depends on what you do today.",
    "person": "Mahatma Gandhi"
  },
  {
    "index": 3,
    "quote": "Strength does not come from physical capacity. It comes from an indomitable will.",
    "person": "Mahatma Gandhi"
  },
  {
    "index": 4,
    "quote": "Discipline is the bridge between goals and accomplishment.",
    "person": "Jim Rohn"
  },
  {
    "index": 5,
    "quote": "Success is nothing more than a few simple disciplines practiced every day.",
    "person": "Jim Rohn"
  },
  {
    "index": 6,
    "quote": "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    "person": "Aristotle"
  },
  {
    "index": 7,
    "quote": "If you are not willing to risk the usual, you will have to settle for the ordinary.",
    "person": "Jim Rohn"
  },
  {
    "index": 8,
    "quote": "The pain of discipline is far less than the pain of regret.",
    "person": "Sarah Bombell"
  },
  {
    "index": 9,
    "quote": "Success usually comes to those who are too busy to be looking for it.",
    "person": "Henry David Thoreau"
  },
  {
    "index": 10,
    "quote": "Without self-discipline, success is impossible, period.",
    "person": "Lou Holtz"
  },

  {
    "index": 11,
    "quote": "I fear not the man who has practiced 10,000 kicks once, but I fear the man who has practiced one kick 10,000 times.",
    "person": "Bruce Lee"
  },
  {
    "index": 12,
    "quote": "Long-term consistency always beats short-term intensity.",
    "person": "James Clear"
  },
  {
    "index": 13,
    "quote": "You do not rise to the level of your goals. You fall to the level of your systems.",
    "person": "James Clear"
  },
  {
    "index": 14,
    "quote": "Excellence is a continuous process, not an accident.",
    "person": "A. P. J. Abdul Kalam"
  },
  {
    "index": 15,
    "quote": "Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.",
    "person": "A. P. J. Abdul Kalam"
  },
  {
    "index": 16,
    "quote": "Man needs difficulties in life because they are necessary to enjoy success.",
    "person": "A. P. J. Abdul Kalam"
  },
  {
    "index": 17,
    "quote": "You have to be disciplined if you want to be successful.",
    "person": "Zig Ziglar"
  },
  {
    "index": 18,
    "quote": "What you do every day matters more than what you do once in a while.",
    "person": "Gretchen Rubin"
  },
  {
    "index": 19,
    "quote": "The secret of your success is found in your daily routine.",
    "person": "John C. Maxwell"
  },
  {
    "index": 20,
    "quote": "Do not pray for an easy life, pray for the strength to endure a difficult one.",
    "person": "Bruce Lee"
  },

  {
    "index": 21,
    "quote": "Self-discipline begins with the mastery of your thoughts.",
    "person": "Napoleon Hill"
  },
  {
    "index": 22,
    "quote": "Victory belongs to the most persevering.",
    "person": "Napoleon Bonaparte"
  },
  {
    "index": 23,
    "quote": "Success is the sum of small efforts repeated day in and day out.",
    "person": "Robert Collier"
  },
  {
    "index": 24,
    "quote": "You miss 100% of the shots you don’t take.",
    "person": "Wayne Gretzky"
  },
  {
    "index": 25,
    "quote": "He who conquers himself is the mightiest warrior.",
    "person": "Confucius"
  },
  {
    "index": 26,
    "quote": "It does not matter how slowly you go as long as you do not stop.",
    "person": "Confucius"
  },
  {
    "index": 27,
    "quote": "The will to win, the desire to succeed, the urge to reach your full potential — these are the keys that will unlock the door to personal excellence.",
    "person": "Confucius"
  },
  {
    "index": 28,
    "quote": "The harder the struggle, the more glorious the triumph.",
    "person": "Thomas Paine"
  },
  {
    "index": 29,
    "quote": "Discipline is remembering what you want.",
    "person": "David Campbell"
  },
  {
    "index": 30,
    "quote": "Success is not for the lazy.",
    "person": "Unknown Public Figure"
  },

  {
    "index": 31,
    "quote": "Hard work beats talent when talent doesn’t work hard.",
    "person": "Tim Notke"
  },
  {
    "index": 32,
    "quote": "You become successful the moment you start moving toward a worthwhile goal.",
    "person": "Charles Carlson"
  },
  {
    "index": 33,
    "quote": "Small disciplines repeated with consistency every day lead to great achievements gained slowly over time.",
    "person": "John C. Maxwell"
  },
  {
    "index": 34,
    "quote": "The difference between successful people and very successful people is that very successful people say no to almost everything.",
    "person": "Warren Buffett"
  },
  {
    "index": 35,
    "quote": "Chains of habit are too light to be felt until they are too heavy to be broken.",
    "person": "Warren Buffett"
  },
  {
    "index": 36,
    "quote": "Motivation gets you started. Habit keeps you going.",
    "person": "Jim Ryun"
  },
  {
    "index": 37,
    "quote": "Discipline is doing what needs to be done, even if you don’t want to do it.",
    "person": "David Goggins"
  },
  {
    "index": 38,
    "quote": "Suffering is the true test of life.",
    "person": "David Goggins"
  },
  {
    "index": 39,
    "quote": "You are in danger of living a life so comfortable that you will die without ever realizing your true potential.",
    "person": "David Goggins"
  },
  {
    "index": 40,
    "quote": "Great things are done by a series of small things brought together.",
    "person": "Vincent Van Gogh"
  },

  {
    "index": 41,
    "quote": "If you spend too much time thinking about a thing, you’ll never get it done.",
    "person": "Bruce Lee"
  },
  {
    "index": 42,
    "quote": "Work hard in silence, let success make the noise.",
    "person": "Frank Ocean"
  },
  {
    "index": 43,
    "quote": "The only limit to our realization of tomorrow is our doubts of today.",
    "person": "Franklin D. Roosevelt"
  },
  {
    "index": 44,
    "quote": "Energy and persistence conquer all things.",
    "person": "Benjamin Franklin"
  },
  {
    "index": 45,
    "quote": "Lost time is never found again.",
    "person": "Benjamin Franklin"
  },
  {
    "index": 46,
    "quote": "Do what you can, with what you have, where you are.",
    "person": "Theodore Roosevelt"
  },
  {
    "index": 47,
    "quote": "Believe you can and you’re halfway there.",
    "person": "Theodore Roosevelt"
  },
  {
    "index": 48,
    "quote": "The secret of getting ahead is getting started.",
    "person": "Mark Twain"
  },
  {
    "index": 49,
    "quote": "Continuous effort, not strength or intelligence, is the key to unlocking our potential.",
    "person": "Winston Churchill"
  },
  {
    "index": 50,
    "quote": "Never, never, never give up.",
    "person": "Winston Churchill"
  },
   {
    "index": 51,
    "quote": "Success is walking from failure to failure with no loss of enthusiasm.",
    "person": "Winston Churchill"
  },
  {
    "index": 52,
    "quote": "An ounce of discipline is worth more than a ton of motivation.",
    "person": "Jim Rohn"
  },
  {
    "index": 53,
    "quote": "You cannot escape the responsibility of tomorrow by evading it today.",
    "person": "Abraham Lincoln"
  },
  {
    "index": 54,
    "quote": "The best way to predict the future is to create it.",
    "person": "Peter Drucker"
  },
  {
    "index": 55,
    "quote": "Well done is better than well said.",
    "person": "Benjamin Franklin"
  },
  {
    "index": 56,
    "quote": "Nothing will work unless you do.",
    "person": "Maya Angelou"
  },
  {
    "index": 57,
    "quote": "Freedom is not given, it is taken through discipline and sacrifice.",
    "person": "Netaji Subhas Chandra Bose"
  },
  {
    "index": 58,
    "quote": "The difference between ordinary and extraordinary is that little extra.",
    "person": "Jimmy Johnson"
  },
  {
    "index": 59,
    "quote": "A goal without a plan is just a wish.",
    "person": "Antoine de Saint-Exupéry"
  },
  {
    "index": 60,
    "quote": "Self-belief and hard work will always earn you success.",
    "person": "Virat Kohli"
  },

  {
    "index": 61,
    "quote": "You must expect great things of yourself before you can do them.",
    "person": "Michael Jordan"
  },
  {
    "index": 62,
    "quote": "To give anything less than your best is to sacrifice the gift.",
    "person": "Steve Prefontaine"
  },
  {
    "index": 63,
    "quote": "There are no secrets to success. It is the result of preparation, hard work, and learning from failure.",
    "person": "Colin Powell"
  },
  {
    "index": 64,
    "quote": "We may encounter many defeats but we must not be defeated.",
    "person": "Maya Angelou"
  },
  {
    "index": 65,
    "quote": "If people knew how hard I worked to get my mastery, it wouldn’t seem so wonderful at all.",
    "person": "Michelangelo"
  },
  {
    "index": 66,
    "quote": "Excellence is never an accident; it is the result of high intention, sincere effort, and intelligent execution.",
    "person": "Aristotle"
  },
  {
    "index": 67,
    "quote": "The successful warrior is the average man, with laser-like focus.",
    "person": "Bruce Lee"
  },
  {
    "index": 68,
    "quote": "Discipline is the soul of an army; it makes small numbers formidable.",
    "person": "George Washington"
  },
  {
    "index": 69,
    "quote": "If you want to shine like the sun, first burn like the sun.",
    "person": "A. P. J. Abdul Kalam"
  },
  {
    "index": 70,
    "quote": "Those who dare to fail miserably can achieve greatly.",
    "person": "John F. Kennedy"
  },

  {
    "index": 71,
    "quote": "Work hard now, suffer less later.",
    "person": "Prabhas"
  },
  {
    "index": 72,
    "quote": "A man is but the product of his thoughts. What he thinks, he becomes.",
    "person": "Mahatma Gandhi"
  },
  {
    "index": 73,
    "quote": "Effort only fully releases its reward after a person refuses to quit.",
    "person": "Napoleon Hill"
  },
  {
    "index": 74,
    "quote": "One day or day one. You decide.",
    "person": "Paulo Coelho"
  },
  {
    "index": 75,
    "quote": "When you want to succeed as bad as you want to breathe, then you’ll be successful.",
    "person": "Eric Thomas"
  },
  {
    "index": 76,
    "quote": "Success demands singleness of purpose.",
    "person": "Vince Lombardi"
  },
  {
    "index": 77,
    "quote": "Do not lower your goals to your abilities. Raise your abilities to your goals.",
    "person": "Swami Vivekananda"
  },
  {
    "index": 78,
    "quote": "Arise, awake, and stop not till the goal is reached.",
    "person": "Swami Vivekananda"
  },
  {
    "index": 79,
    "quote": "You don’t get what you wish for. You get what you work for.",
    "person": "Daniel Milstein"
  },
  {
    "index": 80,
    "quote": "There is no substitute for hard work.",
    "person": "Thomas Edison"
  },

  {
    "index": 81,
    "quote": "Opportunity is missed by most people because it is dressed in overalls and looks like work.",
    "person": "Thomas Edison"
  },
  {
    "index": 82,
    "quote": "The only way to do great work is to love what you do.",
    "person": "Steve Jobs"
  },
  {
    "index": 83,
    "quote": "Stay hungry, stay foolish.",
    "person": "Steve Jobs"
  },
  {
    "index": 84,
    "quote": "I never dreamed about success. I worked for it.",
    "person": "Estee Lauder"
  },
  {
    "index": 85,
    "quote": "If you don’t build your dream, someone else will hire you to help build theirs.",
    "person": "Dhirubhai Ambani"
  },
  {
    "index": 86,
    "quote": "Chase excellence, success will follow.",
    "person": "Sachin Tendulkar"
  },
  {
    "index": 87,
    "quote": "Discipline is the refining fire by which talent becomes ability.",
    "person": "Roy L. Smith"
  },
  {
    "index": 88,
    "quote": "You have power over your mind, not outside events. Realize this, and you will find strength.",
    "person": "Marcus Aurelius"
  },
  {
    "index": 89,
    "quote": "Waste no more time arguing about what a good man should be. Be one.",
    "person": "Marcus Aurelius"
  },
  {
    "index": 90,
    "quote": "If it doesn’t challenge you, it won’t change you.",
    "person": "Fred DeVito"
  },

  {
    "index": 91,
    "quote": "Success is earned through daily self-discipline.",
    "person": "John Wooden"
  },
  {
    "index": 92,
    "quote": "Make each day your masterpiece.",
    "person": "John Wooden"
  },
  {
    "index": 93,
    "quote": "Do the hard jobs first. The easy jobs will take care of themselves.",
    "person": "Dale Carnegie"
  },
  {
    "index": 94,
    "quote": "The price of discipline is always less than the pain of regret.",
    "person": "Nido Qubein"
  },
  {
    "index": 95,
    "quote": "What we do in life echoes in eternity.",
    "person": "Marcus Aurelius"
  },
  {
    "index": 96,
    "quote": "You are remembered for the rules you break.",
    "person": "Douglas MacArthur"
  },
  {
    "index": 97,
    "quote": "Don’t count the days, make the days count.",
    "person": "Muhammad Ali"
  },
  {
    "index": 98,
    "quote": "Impossible is just an opinion.",
    "person": "Paulo Coelho"
  },
  {
    "index": 99,
    "quote": "Champions keep playing until they get it right.",
    "person": "Billie Jean King"
  },
  {
    "index": 100,
    "quote": "Discipline and perseverance are the foundation of greatness.",
    "person": "A. P. J. Abdul Kalam"
  }


]

const randomNumber = Math.floor(Math.random() * 100) + 1;

let obj;
export default obj = quotes[randomNumber];