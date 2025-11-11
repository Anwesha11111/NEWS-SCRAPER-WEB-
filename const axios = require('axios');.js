const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');

const url = 'https://www.bbc.com/news';

axios.get(url)
  .then(response => {
    const html = response.data;
    const $ = cheerio.load(html);

    const headlines = [];
    $('.gs-c-promo-heading').each((index, element) => {
      headlines.push($(element).text().trim());
    });

    // Save to file
    fs.writeFileSync('headlines.txt', headlines.join('\n'));
    fs.writeFileSync('headlines.json', JSON.stringify(headlines, null, 2));
    console.log('Headlines saved to headlines.txt and headlines.json');
  })
  .catch(error => {
    console.error('Error fetching the page:', error);
  });
