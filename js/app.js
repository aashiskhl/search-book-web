$(document).ready(function () {
  // Cache jQuery selectors
  const $searchForm = $('#searchForm');
  const $searchInput = $('#searchInput');
  const $initialMessage = $('#initialMessage');
  const $loadingSpinner = $('#loadingSpinner');
  const $errorMessage = $('#errorMessage');
  const $resultsContent = $('#resultsContent');

  $searchForm.on('submit', function (e) {
    e.preventDefault();
    const query = $searchInput.val().trim();
    if (!query) return;

    // 1. Set UI to loading state
    $initialMessage.addClass('d-none');
    $errorMessage.addClass('d-none');
    $resultsContent.empty(); // Clear previous results
    $loadingSpinner.removeClass('d-none');

    const API_URL = 'https://book-search-api-922752677763.us-east4.run.app/search-books';
    // const API_URL = 'http://localhost:8000/sample';

    $.ajax({
      url: API_URL,
      type: 'POST',
      contentType: 'application/json',
      data: JSON.stringify({query: query}),
      success: function (data) {
        console.log(data);
        renderResults(data);
      },
      error: function (jqXHR, textStatus, errorThrown) {
        let errorMsg = 'Oops! Something went wrong. Please try again.';
        console.error("Error fetching recommendations:", errorThrown);
        showError(errorMsg);
      },
      complete: function () {
        $loadingSpinner.addClass('d-none');
      }
    });
  });

  function renderResults(response) {
      const books = response.books;
      const greeting = response.greeting;
      const $resultsContent = $('#resultsContent');
      $resultsContent.empty();

      // Show greeting
      if (greeting) {
          $resultsContent.append(`<h4 class="mb-4">${greeting}</h4>`);
      }

      // Show book cards
      if (!books || books.length === 0) {
          showError("No book recommendations found for your query. Please try another search.");
          return;
      }

      books.forEach(book => {
          const card = `
              <div class="card mb-3">
                  <div class="card-body">
                      <h5 class="card-title">${book.title}</h5>
                      <h6 class="card-subtitle mb-2 text-muted">${book.author}</h6>
                      <p class="card-text">${book.description}</p>
                  </div>
              </div>
          `;
          $resultsContent.append(card);
      });
  }



  function showError(message) {
    $errorMessage.text(message).removeClass('d-none');
  }
});
