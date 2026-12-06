
homepage

1square by thing you want to show:
latest entry
latest menu
tags
whatever


---

book system 

  => books
      => book 1
         #  the special content for that book?
         |  book has a very specific set of files 
         |=> content 1.md
         |=> content 2.md
         |=> content 3.md
         |=> bibliography.md
  => essays
      |=> essay1
      |=> essay2
      |=> essay3
      |=> essay4


books contains:

   - content for the book: preface, intro, outro, postface, bibliography (built from each chapter), 
   - a toc metadata to build the book, and include all the content like this : collection/id

``` 

toc:
  - book/cover
  - book/preface
  - essays/essay2
  - essays/essay3
  - essays/essay1
  - book/postface
  - book/bibliography
  - book/index
```

This will create a table of content for print / epub / web and generates the pages for the web.

Note that this is interesting as you may call content from a book. but some essays may belong to multiple books.


