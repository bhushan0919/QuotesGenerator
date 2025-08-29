document.addEventListener('DOMContentLoaded', function () {
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const generateBtn = document.getElementById('generate-btn');
    const categoryButtons = document.querySelectorAll('.category-btn');

    let currentCategory = 'happy';

    // Quote database
    const quotes = {
        happy: [
            {
                text: "The greatest happiness you can have is knowing that you do not necessarily require happiness.",
                author: "William Saroyan"
            },
            {
                text: "Happiness is not something ready made. It comes from your own actions.",
                author: "Dalai Lama"
            },
            {
                text: "The purpose of our lives is to be happy.",
                author: "Dalai Lama"
            },
            {
                text: "Joy is the simplest form of gratitude.",
                author: "Karl Barth"
            },
            {
                text: "Happiness is a warm puppy.",
                author: "Charles M. Schulz"
            }
        ],
        sad: [
            {
                text: "The word 'happiness' would lose its meaning if it were not balanced by sadness.",
                author: "Carl Jung"
            },
            {
                text: "Tears come from the heart and not from the brain.",
                author: "Leonardo da Vinci"
            },
            {
                text: "Deep unspeakable suffering may well be called a baptism, a regeneration, the initiation into a new state.",
                author: "George Eliot"
            },
            {
                text: "The sorrow which has no vent in tears may make other organs weep.",
                author: "Henry Maudsley"
            },
            {
                text: "Sadness is but a wall between two gardens.",
                author: "Kahlil Gibran"
            }
        ],
        lovely: [
            {
                text: "The best thing to hold onto in life is each other.",
                author: "Audrey Hepburn"
            },
            {
                text: "Love is composed of a single soul inhabiting two bodies.",
                author: "Aristotle"
            },
            {
                text: "To love and be loved is to feel the sun from both sides.",
                author: "David Viscott"
            },
            {
                text: "The greatest happiness of life is the conviction that we are loved; loved for ourselves, or rather, loved in spite of ourselves.",
                author: "Victor Hugo"
            },
            {
                text: "Love isn't something you find. Love is something that finds you.",
                author: "Loretta Young"
            }
        ],
        motivational: [
            {
                text: "The only way to do great work is to love what you do.",
                author: "Steve Jobs"
            },
            {
                text: "Don't watch the clock; do what it does. Keep going.",
                author: "Sam Levenson"
            },
            {
                text: "Believe you can and you're halfway there.",
                author: "Theodore Roosevelt"
            },
            {
                text: "Everything you've ever wanted is on the other side of fear.",
                author: "George Addair"
            },
            {
                text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
                author: "Winston Churchill"
            }
        ]
    };

    // Set active category
    categoryButtons.forEach(button => {
        button.addEventListener('click', function () {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category');
        });
    });

    // Generate random quote
    function generateQuote() {
        const categoryQuotes = quotes[currentCategory];
        const randomIndex = Math.floor(Math.random() * categoryQuotes.length);
        const randomQuote = categoryQuotes[randomIndex];

        quoteText.textContent = randomQuote.text;
        quoteAuthor.textContent = "- " + randomQuote.author;

        // Add fade animation
        quoteText.style.opacity = 0;
        quoteAuthor.style.opacity = 0;

        setTimeout(() => {
            quoteText.style.opacity = 1;
            quoteAuthor.style.opacity = 1;
        }, 300);
    }

    // Event listeners
    generateBtn.addEventListener('click', generateQuote);

    // Generate a quote on load
    setTimeout(generateQuote, 500);
});