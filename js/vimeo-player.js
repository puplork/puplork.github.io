
document.addEventListener('DOMContentLoaded', function() {

  // Find all Vimeo video items on the page
  const videos = document.querySelectorAll('.vid-item[data-vimeo-id]');

  videos.forEach(function(item) {

    const videoId = item.dataset.vimeoId;
    const thumbnail = item.querySelector('.thumb img');

    // Retrieve Vimeo thumbnail
    fetch('https://vimeo.com/api/oembed.json?url=https://vimeo.com/' + videoId)
      .then(response => response.json())
      .then(data => {
        if (thumbnail) {
          thumbnail.src = data.thumbnail_url;
        }
      })
      .catch(error => console.log('Vimeo thumbnail error:', error));

    // Play video when clicked
    item.addEventListener('click', function() {

      const player = document.getElementById('vid_frame');

      if (player) {
        player.src = 'https://player.vimeo.com/video/' + videoId +
          '?autopause=0&player_id=0&app_id=58479&autoplay=1';
      }

    });

  });

});
