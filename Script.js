<script>
    document.addEventListener('click', function (e) 
    const nav = document.getElementById('navList');
    const toggle = document.querySelector('.nav-toggle');

    if (!nav.contains(e.target) && !toggle.contains(e.target))
    {
        nav.classList.remove('open')
    }
);
</script>
