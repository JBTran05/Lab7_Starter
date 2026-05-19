Jordan Tran

## Check Your Understanding

## Question 1
I would fit automated tests within a Github action that runs whenever code is pushed. This way, bugs are caught automatically before they make it into the main branch without relying on anyone to remember to run tests manually.

## Question 2 
No because they are for simuating user interactions with the actual browser/UI from start to finish. Checking if a function returns the correct output is a unit test, which you should use Jest alone for that.

## Question 3 
Navigation mode analyzes pages as it loads from scratch, so it can measure performance and metrics like load time and JS execution. Snapshop on the other hand analyzed the page in its current state without reloading, so it's better for finding accessibility issues but can't measure load performance or JS.

## Question 4
1. Add a 'lang' attribute to the html element to improve accessibility for screen readers (<'html lang="en">')

2. Add a meta description to improve SEO so search engines can better understand the page's content

3. Use efficient cache lifetimes to reduce unnecessary asset re-downloads for returning users, saving an estimated 10 KiB






