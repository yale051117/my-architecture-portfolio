document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const heartButtons = document.querySelectorAll('.heart-btn');

    // 필터 기능
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');

            // 모든 버튼에서 active 클래스 제거
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // 클릭한 버튼에 active 클래스 추가
            this.classList.add('active');

            // 프로젝트 카드 필터링
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === '전체' || category === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // localStorage에서 저장된 좋아요 정보 불러오기
    function loadFavorites() {
        const favorites = JSON.parse(localStorage.getItem('favoriteProjects') || '[]');
        heartButtons.forEach(button => {
            const card = button.closest('.project-card');
            const cardId = card.id;
            
            if (favorites.includes(cardId)) {
                button.classList.add('favorite');
            }
        });
    }

    // 초기 로드 시 좋아요 상태 복원
    loadFavorites();

    // 하트 버튼 클릭 이벤트
    heartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.project-card');
            const cardId = card.id;
            
            // localStorage에서 현재 좋아요 목록 가져오기
            let favorites = JSON.parse(localStorage.getItem('favoriteProjects') || '[]');
            
            // 이미 좋아요가 되어 있는지 확인
            const isFavorite = favorites.includes(cardId);
            
            if (isFavorite) {
                // 좋아요 제거
                favorites = favorites.filter(id => id !== cardId);
                this.classList.remove('favorite');
            } else {
                // 좋아요 추가
                favorites.push(cardId);
                this.classList.add('favorite');
            }
            
            // localStorage에 저장
            localStorage.setItem('favoriteProjects', JSON.stringify(favorites));
        });
    });
});

