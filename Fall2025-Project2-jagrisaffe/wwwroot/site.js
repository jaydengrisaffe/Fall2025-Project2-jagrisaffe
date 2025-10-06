$(document).ready(function() {
    const SEARCH_ENGINE_ID = 'a44219f59f7fa4fd7';
    const API_KEY = 'AIzaSyAIlseI3mGYT9Y78Sw4T7A4imKBJ4tVzjU';
    const API_URL = 'https://www.googleapis.com/customsearch/v1';
    
    $("#time").dialog({
        autoOpen: false,
        modal: true,
        width: 300
    });
    
    function performSearch(isLucky = false) {
        const query = $('#query').val().trim();
        const $resultsDiv = $('#searchResults');

        if (query === "") {
            $resultsDiv.html('<p class="error-msg">Please enter a search query.</p>').css('visibility', 'visible');
            return;
        }

        $resultsDiv.html('<p>Surfing the web for "' + query + '"...</p>').css('visibility', 'visible');

        const requestUrl = `${API_URL}?key=${API_KEY}&cx=${SEARCH_ENGINE_ID}&q=${encodeURIComponent(query)}`;

        $.ajax({
            url: requestUrl,
            method: 'GET',
            dataType: 'json',
            success: function(data) {
                if (isLucky && data.items && data.items.length > 0) {
                    window.location.href = data.items[0].link;
                } else {
                    renderResults(data);
                }
            },
            error: function(xhr, status, error) {
                console.error("Search API Error:", status, error);
                $resultsDiv.html('<p class="error-msg">An error occurred while fetching results. Check console for details.</p>');
            }
        });
    }
    
    function renderResults(data) {
        const $resultsDiv = $('#searchResults');
        $resultsDiv.empty();

        if (data.items && data.items.length > 0) {
            data.items.forEach(item => {
                const resultHtml = `
                    <div class="result-item">
                        <h3 class="result-title"><a href="${item.link}" target="_blank">${item.title}</a></h3>
                        <a href="${item.link}" class="result-link" target="_blank">${item.displayLink}</a>
                        <p class="result-snippet">${item.snippet}</p>
                    </div>
                `;
                $resultsDiv.append(resultHtml);
            });
        } else {
            $resultsDiv.html('<p>No results found for your query. Try a different path in the cosmos.</p> ');
        }
        $resultsDiv.css('visibility', 'visible');
    }
    
    function showCurrentTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const formattedTime = `${hours}:${minutes}`;

        $('#time').html('<p>' + formattedTime + '</p>').css('visibility', 'visible');
        $("#time").dialog("open");
    }
    
    $('#search-button').on('click', function() {
        performSearch(false);
    });

    $('#query').on('keypress', function(e) {
        if (e.which === 13) {
            performSearch(false);
        }
    });

    $('#time-button').on('click', showCurrentTime);
    
    $('#lucky-button').on('click', function() {
        performSearch(true);
    });
});