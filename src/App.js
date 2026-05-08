// ✅ 거지맵 클론 - StackBlitz 단일 파일 버전
// 사용법: src/App.jsx 내용을 이 코드로 전체 교체 후 저장!

import React, { useState } from 'react';

// ──────────────────────────────────────────────
// 📦 데이터
// ──────────────────────────────────────────────
const RESTAURANTS = [
  {
    id: 1,
    name: '소문난집 순대국',
    icon: '🍚',
    cat: '한식',
    price: 4500,
    priceLabel: '4,500원',
    menu: '순대국밥 4,500 / 내장국밥 5,000 / 공기밥 무한리필',
    addr: '종로구 인의동',
    star: 4.8,
    cnt: 127,
    hot: true,
    lx: 22,
    ly: 30,
    desc: '30년 전통 순대국. 공기밥 무한리필.',
    open: '07:00~21:00',
    off: '일요일',
  },
  {
    id: 2,
    name: '청룡각 짬뽕',
    icon: '🍜',
    cat: '중식',
    price: 6000,
    priceLabel: '6,000원',
    menu: '짬뽕 6,000 / 짜장면 5,500 / 탕수육(소) 12,000',
    addr: '중구 을지로3가',
    star: 4.5,
    cnt: 88,
    hot: false,
    lx: 48,
    ly: 55,
    desc: '을지로 터줏대감. 시원한 짬뽕 육수.',
    open: '10:30~20:30',
    off: '일요일',
  },
  {
    id: 3,
    name: '할머니 손만두',
    icon: '🥟',
    cat: '분식',
    price: 4000,
    priceLabel: '4,000원',
    menu: '군만두 4,000 / 물만두 4,500 / 만두국 5,000',
    addr: '은평구 불광동',
    star: 4.7,
    cnt: 64,
    hot: false,
    lx: 72,
    ly: 28,
    desc: '할머니가 직접 빚는 수제 만두. 현금만 가능.',
    open: '09:00~18:00',
    off: '일·월요일',
  },
  {
    id: 4,
    name: '엄마손 백반',
    icon: '🍱',
    cat: '백반',
    price: 5500,
    priceLabel: '5,500원',
    menu: '백반 5,500 / 제육볶음 7,000 / 된장찌개 6,000',
    addr: '마포구 공덕동',
    star: 4.6,
    cnt: 95,
    hot: true,
    lx: 35,
    ly: 72,
    desc: '반찬 6가지 포함 집밥. 11~14시 웨이팅.',
    open: '11:00~20:00',
    off: '토·일요일',
  },
  {
    id: 5,
    name: '황금 카레집',
    icon: '🍛',
    cat: '한식',
    price: 4000,
    priceLabel: '4,000원',
    menu: '카레라이스 4,000 / 돈가스카레 5,500',
    addr: '동대문구 전농동',
    star: 4.4,
    cnt: 52,
    hot: true,
    lx: 60,
    ly: 72,
    desc: '화요일 카레데이 3,500원! 사이즈업 무료.',
    open: '10:00~19:00',
    off: '일요일',
  },
];

const DEALS = [
  {
    id: 1,
    title: '점심특선 백반 4,500원',
    place: '엄마손 백반 · 마포구',
    body: '오전 11시~오후 2시 한정. 된장찌개 + 반찬 6가지 + 공기밥 무한리필!',
    price: '4,500원',
    orig: '5,500원',
    disc: '18%↓',
    time: '1시간 전',
    likes: 34,
    deadline: '오늘 14:00까지',
  },
  {
    id: 2,
    title: '짬뽕 5,500원 (배달비 0원)',
    place: '청룡각 · 중구',
    body: '배달의민족 쿠폰 적용 시 5,500원. 최소주문 없음. 코드: GAZI500',
    price: '5,500원',
    orig: '6,000원',
    disc: '8%↓',
    time: '2시간 전',
    likes: 21,
    deadline: '오늘 자정까지',
  },
  {
    id: 3,
    title: '순대국밥 오픈기념 4,000원',
    place: '소문난집 · 종로구',
    body: '3주년 기념. 선착순 30명. 현금 결제만 가능. 매일 오전 7시부터!',
    price: '4,000원',
    orig: '4,500원',
    disc: '11%↓',
    time: '3시간 전',
    likes: 58,
    deadline: '이번 주 내내',
  },
  {
    id: 4,
    title: '화요 카레데이 3,500원',
    place: '황금카레집 · 동대문구',
    body: '매주 화요일 카레데이. 사이즈업 무료. 공기밥 추가 500원.',
    price: '3,500원',
    orig: '4,000원',
    disc: '12%↓',
    time: '5시간 전',
    likes: 17,
    deadline: '매주 화요일',
  },
];

const BANGS_INIT = [
  {
    id: 1,
    user: '익명77',
    text: '종로 을지로 쪽에 5천원 이하 점심 아는 분? 요즘 너무 힘드네요 😭',
    time: '10분 전',
    likes: 12,
    comments: 5,
  },
  {
    id: 2,
    user: '익명33',
    text: '황금카레집 진짜 맛있어요. 가격도 싸고 양도 많고 강추!',
    time: '25분 전',
    likes: 28,
    comments: 3,
  },
  {
    id: 3,
    user: '익명12',
    text: '마포 공덕역 근처 백반집 4500원짜리 숨은 맛집. 제보 올릴게요 📍',
    time: '1시간 전',
    likes: 44,
    comments: 9,
  },
  {
    id: 4,
    user: '익명88',
    text: '국밥 한 그릇 9천원이라니.. 거지맵 없었으면 굶을 뻔 ㅠㅠ',
    time: '2시간 전',
    likes: 77,
    comments: 14,
  },
];

const CATS = ['전체', '한식', '중식', '분식', '백반', '5천원↓'];
const O = '#FF5C00'; // 오렌지 메인 컬러
const OL = '#FFF0E8'; // 오렌지 연한 배경

// ──────────────────────────────────────────────
// 🗺️ 지도 탭
// ──────────────────────────────────────────────
function MapTab({ onTip }) {
  const [sel, setSel] = useState(0);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('전체');

  const filtered = RESTAURANTS.filter((r) => {
    const mQ = r.name.includes(q) || r.cat.includes(q) || r.addr.includes(q);
    const mF =
      filter === '전체' ||
      (filter === '5천원↓' ? r.price <= 5000 : r.cat === filter);
    return mQ && mF;
  });

  const cur = RESTAURANTS[sel];

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {/* 검색 */}
      <div
        style={{
          padding: '10px 14px',
          borderBottom: '1px solid #eee',
          background: '#fff',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: '#f5f4f0',
            borderRadius: 24,
            padding: '9px 14px',
          }}
        >
          <span>🔍</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="지역, 식당 검색..."
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              fontSize: 14,
              color: '#333',
              outline: 'none',
            }}
          />
        </div>
      </div>

      {/* 카테고리 */}
      <div
        style={{
          display: 'flex',
          gap: 6,
          padding: '8px 14px',
          borderBottom: '1px solid #eee',
          background: '#fff',
          overflowX: 'auto',
        }}
      >
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            style={{
              padding: '6px 13px',
              borderRadius: 20,
              border: `1.5px solid ${filter === c ? O : '#e0e0e0'}`,
              background: filter === c ? OL : '#fff',
              color: filter === c ? O : '#666',
              fontSize: 13,
              fontWeight: filter === c ? 600 : 400,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* 목업 지도 */}
      <div
        style={{
          position: 'relative',
          height: 240,
          background: 'linear-gradient(135deg,#e8f0e4,#dcecd6)',
          overflow: 'hidden',
        }}
      >
        {/* 도로 */}
        {[33, 62].map((t) => (
          <div
            key={t}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${t}%`,
              height: 13,
              background: 'rgba(255,255,255,0.75)',
            }}
          />
        ))}
        {[28, 65].map((l) => (
          <div
            key={l}
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${l}%`,
              width: 12,
              background: 'rgba(255,255,255,0.75)',
            }}
          />
        ))}
        {/* 건물 블록 */}
        {[
          { t: '4%', l: '4%', w: '22%', h: '26%' },
          { t: '4%', l: '31%', w: '31%', h: '26%' },
          { t: '4%', l: '67%', w: '27%', h: '26%' },
          { t: '38%', l: '4%', w: '22%', h: '19%' },
          { t: '38%', l: '31%', w: '31%', h: '19%' },
          { t: '65%', l: '4%', w: '22%', h: '28%' },
          { t: '65%', l: '31%', w: '31%', h: '28%' },
          { t: '38%', l: '67%', w: '27%', h: '54%', bg: '#b8d8e8' },
        ].map((b, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: b.t,
              left: b.l,
              width: b.w,
              height: b.h,
              background: b.bg || 'rgba(180,210,170,0.5)',
              borderRadius: 4,
            }}
          />
        ))}
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            right: 8,
            background: 'rgba(255,255,255,0.88)',
            borderRadius: 8,
            padding: '4px 10px',
            fontSize: 11,
            color: '#666',
          }}
        >
          📌 {filtered.length}개 식당
        </div>
        {/* 핀 */}
        {RESTAURANTS.map((r, i) => {
          const isSel = i === sel;
          const inF = filtered.includes(r);
          return (
            <div
              key={r.id}
              onClick={() => setSel(i)}
              style={{
                position: 'absolute',
                left: `${r.lx}%`,
                top: `${r.ly}%`,
                transform: 'translate(-50%,-100%)',
                cursor: 'pointer',
                zIndex: isSel ? 20 : 10,
                opacity: inF ? 1 : 0.25,
                transition: 'all 0.15s',
              }}
            >
              <div
                style={{
                  width: isSel ? 40 : 32,
                  height: isSel ? 40 : 32,
                  background: isSel ? '#c43d00' : O,
                  borderRadius: '50% 50% 50% 0',
                  transform: 'rotate(-45deg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isSel
                    ? '0 4px 14px rgba(255,92,0,0.5)'
                    : '0 2px 6px rgba(0,0,0,0.2)',
                  transition: 'all 0.15s',
                }}
              >
                <span
                  style={{
                    transform: 'rotate(45deg)',
                    fontSize: isSel ? 17 : 13,
                  }}
                >
                  {r.icon}
                </span>
              </div>
              {isSel && (
                <div
                  style={{
                    position: 'absolute',
                    top: -8,
                    right: -46,
                    background: '#fff',
                    border: `1.5px solid ${O}`,
                    borderRadius: 10,
                    padding: '2px 7px',
                    fontSize: 10,
                    fontWeight: 700,
                    color: O,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {r.priceLabel}~
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 선택된 식당 상세 */}
      <div
        style={{
          background: '#fff',
          borderTop: `2px solid ${O}`,
          padding: '12px 16px',
        }}
      >
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div
            style={{
              width: 50,
              height: 50,
              background: OL,
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              flexShrink: 0,
            }}
          >
            {cur.icon}
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 3,
              }}
            >
              <span style={{ fontSize: 16, fontWeight: 700 }}>{cur.name}</span>
              {cur.hot && (
                <span
                  style={{
                    background: O,
                    color: '#fff',
                    fontSize: 10,
                    padding: '1px 7px',
                    borderRadius: 8,
                  }}
                >
                  🔥 인기
                </span>
              )}
            </div>
            <div style={{ fontSize: 13, color: '#666', marginBottom: 3 }}>
              {cur.desc}
            </div>
            <div style={{ fontSize: 12, color: '#999' }}>
              🕐 {cur.open} &nbsp;|&nbsp; 휴무: {cur.off}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: O }}>
              {cur.priceLabel}~
            </div>
            <div style={{ fontSize: 12, color: '#f59e0b', fontWeight: 600 }}>
              ★ {cur.star}
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: 8,
            padding: '7px 12px',
            background: '#f9f9f9',
            borderRadius: 10,
            fontSize: 13,
            color: '#444',
            lineHeight: 1.6,
          }}
        >
          {cur.menu}
        </div>
      </div>

      {/* 식당 리스트 */}
      <div style={{ overflowY: 'auto', maxHeight: 280, padding: '8px 12px' }}>
        {filtered.length === 0 ? (
          <div
            style={{ textAlign: 'center', padding: '30px 0', color: '#aaa' }}
          >
            검색 결과 없음 😢
          </div>
        ) : (
          filtered.map((r) => {
            const idx = RESTAURANTS.indexOf(r);
            const isSel = idx === sel;
            return (
              <div
                key={r.id}
                onClick={() => setSel(idx)}
                style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-start',
                  padding: '12px 14px',
                  marginBottom: 8,
                  background: isSel ? OL : '#fff',
                  border: `1px solid ${isSel ? O : '#eee'}`,
                  borderRadius: 14,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    background: OL,
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    flexShrink: 0,
                  }}
                >
                  {r.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      marginBottom: 3,
                    }}
                  >
                    <span style={{ fontSize: 15, fontWeight: 600 }}>
                      {r.name}
                    </span>
                    {r.hot && (
                      <span style={{ fontSize: 11, color: O }}>🔥</span>
                    )}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: 5,
                      marginBottom: 4,
                      flexWrap: 'wrap',
                    }}
                  >
                    {[r.cat, r.addr].map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: 11,
                          padding: '2px 8px',
                          borderRadius: 10,
                          background: '#f3f3f3',
                          color: '#777',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div style={{ fontSize: 13, color: '#aaa' }}>
                    제보 {r.cnt}건
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: O }}>
                    {r.priceLabel}~
                  </div>
                  <div
                    style={{ fontSize: 12, color: '#f59e0b', fontWeight: 600 }}
                  >
                    ★ {r.star}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// 🔥 핫딜 탭
// ──────────────────────────────────────────────
function DealTab() {
  const [liked, setLiked] = useState(new Set());
  const [deals, setDeals] = useState(DEALS);

  const toggleLike = (id) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setDeals((d) =>
          d.map((x) => (x.id === id ? { ...x, likes: x.likes - 1 } : x))
        );
      } else {
        next.add(id);
        setDeals((d) =>
          d.map((x) => (x.id === id ? { ...x, likes: x.likes + 1 } : x))
        );
      }
      return next;
    });
  };

  return (
    <div
      style={{
        padding: 14,
        overflowY: 'auto',
        maxHeight: 'calc(100vh - 120px)',
      }}
    >
      {/* 배너 */}
      <div
        style={{
          background: `linear-gradient(135deg,${O},#ff8c42)`,
          borderRadius: 16,
          padding: '16px 20px',
          marginBottom: 14,
          color: '#fff',
        }}
      >
        <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 4 }}>
          🔥 오늘의 베스트 딜
        </div>
        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 2 }}>
          가성비 맛집 할인 정보 실시간 업데이트
        </div>
        <div style={{ fontSize: 13, opacity: 0.8 }}>
          익명 제보로 모인 진짜 할인 정보
        </div>
      </div>

      {deals.map((deal) => {
        const isLiked = liked.has(deal.id);
        return (
          <div
            key={deal.id}
            style={{
              background: '#fff',
              border: '1px solid #eee',
              borderRadius: 16,
              padding: '15px 16px',
              marginBottom: 12,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 6,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    gap: 7,
                    alignItems: 'center',
                    marginBottom: 4,
                  }}
                >
                  <span
                    style={{
                      background: OL,
                      color: O,
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '2px 8px',
                      borderRadius: 8,
                    }}
                  >
                    할인
                  </span>
                  <span
                    style={{
                      background: '#e8f5e9',
                      color: '#2e7d32',
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: 8,
                    }}
                  >
                    {deal.disc}
                  </span>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>
                  {deal.title}
                </div>
                <div style={{ fontSize: 12, color: '#aaa', marginTop: 2 }}>
                  📍 {deal.place}
                </div>
              </div>
              <div style={{ fontSize: 12, color: '#bbb', flexShrink: 0 }}>
                ⏰ {deal.time}
              </div>
            </div>
            <div
              style={{
                fontSize: 13,
                color: '#555',
                lineHeight: 1.6,
                marginBottom: 8,
              }}
            >
              {deal.body}
            </div>
            <div
              style={{
                display: 'inline-block',
                background: '#f9f9f9',
                borderRadius: 8,
                padding: '4px 10px',
                fontSize: 12,
                color: '#777',
                marginBottom: 12,
              }}
            >
              🗓 {deal.deadline}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: 12,
                    color: '#bbb',
                    textDecoration: 'line-through',
                    marginRight: 6,
                  }}
                >
                  {deal.orig}
                </span>
                <span style={{ fontSize: 22, fontWeight: 700, color: O }}>
                  {deal.price}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => toggleLike(deal.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '7px 14px',
                    borderRadius: 20,
                    border: `1px solid ${isLiked ? O : '#e0e0e0'}`,
                    background: isLiked ? OL : '#fff',
                    color: isLiked ? O : '#888',
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  👍 {deal.likes}
                </button>
                <button
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '7px 14px',
                    borderRadius: 20,
                    border: '1px solid #e0e0e0',
                    background: '#fff',
                    color: '#888',
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  🔗 공유
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ──────────────────────────────────────────────
// 💬 거지방 탭
// ──────────────────────────────────────────────
function BangTab() {
  const [posts, setPosts] = useState(BANGS_INIT);
  const [text, setText] = useState('');
  const [likedP, setLikedP] = useState(new Set());
  const COLORS = [
    '#FF5C00',
    '#7c3aed',
    '#0ea5e9',
    '#10b981',
    '#f59e0b',
    '#ec4899',
  ];

  const submit = () => {
    if (!text.trim()) return;
    const n = Math.floor(Math.random() * 90 + 10);
    setPosts((p) => [
      {
        id: Date.now(),
        user: `익명${n}`,
        text: text.trim(),
        time: '방금 전',
        likes: 0,
        comments: 0,
      },
      ...p,
    ]);
    setText('');
  };

  const like = (id) => {
    setLikedP((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setPosts((p) =>
          p.map((x) => (x.id === id ? { ...x, likes: x.likes - 1 } : x))
        );
      } else {
        next.add(id);
        setPosts((p) =>
          p.map((x) => (x.id === id ? { ...x, likes: x.likes + 1 } : x))
        );
      }
      return next;
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          padding: '12px 16px',
          borderBottom: '1px solid #eee',
          background: '#fff',
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 700 }}>거지방 💬</div>
        <div style={{ fontSize: 12, color: '#aaa' }}>
          완전 익명 · 가성비 정보 공유 · 질문 환영
        </div>
      </div>

      {/* 입력창 */}
      <div
        style={{
          padding: '10px 14px',
          borderBottom: '1px solid #eee',
          background: '#fff',
        }}
      >
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 20 }}>👤</span>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit();
            }}
            placeholder="가성비 맛집 제보, 질문, 정보 공유..."
            style={{
              flex: 1,
              background: '#f5f4f0',
              border: '1px solid #e0e0e0',
              borderRadius: 12,
              padding: '9px 12px',
              fontSize: 14,
              color: '#333',
              outline: 'none',
            }}
          />
          <button
            onClick={submit}
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: text.trim() ? O : '#e0e0e0',
              border: 'none',
              color: '#fff',
              fontSize: 18,
              cursor: text.trim() ? 'pointer' : 'default',
            }}
          >
            ↑
          </button>
        </div>
        <div
          style={{ fontSize: 11, color: '#bbb', marginTop: 5, marginLeft: 36 }}
        >
          🔒 완전 익명 · Enter로 전송
        </div>
      </div>

      {/* 게시글 목록 */}
      <div
        style={{
          overflowY: 'auto',
          maxHeight: 'calc(100vh - 220px)',
          padding: '10px 14px',
        }}
      >
        {posts.map((p, i) => {
          const isL = likedP.has(p.id);
          const c = COLORS[i % COLORS.length];
          return (
            <div
              key={p.id}
              style={{
                background: '#fff',
                border: '1px solid #eee',
                borderRadius: 16,
                padding: '14px',
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: `${c}18`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    fontWeight: 700,
                    color: c,
                  }}
                >
                  {p.user.slice(-2)}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#444' }}>
                    {p.user}
                  </div>
                  <div style={{ fontSize: 11, color: '#bbb' }}>{p.time}</div>
                </div>
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: '#333',
                  lineHeight: 1.65,
                  marginBottom: 10,
                }}
              >
                {p.text}
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  onClick={() => like(p.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: 13,
                    color: isL ? O : '#aaa',
                    cursor: 'pointer',
                    fontWeight: isL ? 600 : 400,
                  }}
                >
                  👍 {p.likes}
                </button>
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: 13,
                    color: '#aaa',
                    cursor: 'pointer',
                  }}
                >
                  💬 {p.comments}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// 📝 제보 모달
// ──────────────────────────────────────────────
function TipModal({ open, onClose }) {
  const [form, setForm] = useState({
    name: '',
    cat: '한식',
    menu: '',
    price: '',
    addr: '',
    info: '',
  });
  const [done, setDone] = useState(false);
  const u = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.name.trim()) {
      alert('식당 이름을 입력해주세요');
      return;
    }
    if (!form.price.trim()) {
      alert('가격 정보를 입력해주세요');
      return;
    }
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setForm({
        name: '',
        cat: '한식',
        menu: '',
        price: '',
        addr: '',
        info: '',
      });
      onClose();
    }, 2000);
  };

  if (!open) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'flex-end',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 600,
          margin: '0 auto',
          background: '#fff',
          borderRadius: '20px 20px 0 0',
          padding: '24px 20px',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {done ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: O,
                marginBottom: 8,
              }}
            >
              제보 완료!
            </div>
            <div style={{ fontSize: 14, color: '#888' }}>
              익명으로 등록됐어요. 검토 후 지도에 표시됩니다.
            </div>
          </div>
        ) : (
          <>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 20,
              }}
            >
              <div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>
                  익명 가격 제보
                </div>
                <div style={{ fontSize: 12, color: '#aaa', marginTop: 2 }}>
                  🔒 완전 익명 처리됩니다
                </div>
              </div>
              <button
                onClick={onClose}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: '#f5f4f0',
                  border: 'none',
                  fontSize: 16,
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>

            {[
              ['식당 이름 *', 'text', 'name', '예: 소문난집 순대국'],
              ['대표 메뉴', 'text', 'menu', '예: 순대국밥, 내장국밥'],
              [
                '가격 정보 *',
                'text',
                'price',
                '예: 순대국밥 4,500원 / 무한리필',
              ],
              ['위치 (주소)', 'text', 'addr', '예: 종로구 인의동 17-3'],
            ].map(([label, type, key, ph]) => (
              <div key={key} style={{ marginBottom: 14 }}>
                <label
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#444',
                    display: 'block',
                    marginBottom: 5,
                  }}
                >
                  {label}
                </label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={(e) => u(key, e.target.value)}
                  placeholder={ph}
                  style={{
                    width: '100%',
                    background: '#f9f9f9',
                    border: '1px solid #e0e0e0',
                    borderRadius: 10,
                    padding: '10px 12px',
                    fontSize: 14,
                    color: '#333',
                    outline: 'none',
                  }}
                />
              </div>
            ))}

            {/* 카테고리 */}
            <div style={{ marginBottom: 14 }}>
              <label
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#444',
                  display: 'block',
                  marginBottom: 5,
                }}
              >
                카테고리
              </label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['한식', '중식', '분식', '백반', '일식', '기타'].map((c) => (
                  <button
                    key={c}
                    onClick={() => u('cat', c)}
                    style={{
                      padding: '6px 13px',
                      borderRadius: 20,
                      border: `1.5px solid ${form.cat === c ? O : '#e0e0e0'}`,
                      background: form.cat === c ? OL : '#fff',
                      color: form.cat === c ? O : '#666',
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* 추가 정보 */}
            <div style={{ marginBottom: 16 }}>
              <label
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#444',
                  display: 'block',
                  marginBottom: 5,
                }}
              >
                추가 정보
              </label>
              <textarea
                value={form.info}
                onChange={(e) => u('info', e.target.value)}
                placeholder="영업시간, 주차, 현금 여부, 특이사항..."
                rows={3}
                style={{
                  width: '100%',
                  background: '#f9f9f9',
                  border: '1px solid #e0e0e0',
                  borderRadius: 10,
                  padding: '10px 12px',
                  fontSize: 14,
                  color: '#333',
                  outline: 'none',
                  resize: 'none',
                }}
              />
            </div>

            <button
              onClick={submit}
              style={{
                width: '100%',
                padding: 14,
                background: O,
                color: '#fff',
                border: 'none',
                borderRadius: 14,
                fontSize: 16,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              📍 제보 올리기
            </button>
            <p
              style={{
                textAlign: 'center',
                fontSize: 12,
                color: '#bbb',
                marginTop: 8,
              }}
            >
              허위 정보 제보 시 계정이 차단될 수 있습니다
            </p>
          </>
        )}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// 🏠 메인 App
// ──────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState('map');
  const [modal, setModal] = useState(false);

  const TABS = [
    { id: 'map', label: '지도', icon: '🗺️' },
    { id: 'deal', label: '핫딜', icon: '🔥' },
    { id: 'bang', label: '거지방', icon: '💬' },
  ];

  return (
    <div
      style={{
        maxWidth: 600,
        margin: '0 auto',
        minHeight: '100vh',
        background: '#f5f4f0',
        fontFamily: "'Noto Sans KR',-apple-system,sans-serif",
      }}
    >
      {/* 헤더 */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          borderBottom: '1px solid #eee',
          background: '#fff',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              background: O,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
            }}
          >
            📍
          </div>
          <div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: O,
                letterSpacing: -0.5,
              }}
            >
              거지맵
            </div>
            <div style={{ fontSize: 11, color: '#aaa' }}>
              고물가 시대 극가성비 식당
            </div>
          </div>
        </div>
        <button
          onClick={() => setModal(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: O,
            color: '#fff',
            border: 'none',
            borderRadius: 20,
            padding: '8px 16px',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          ＋ 익명 제보
        </button>
      </header>

      {/* 탭바 */}
      <nav
        style={{
          display: 'flex',
          borderBottom: '1px solid #eee',
          background: '#fff',
          position: 'sticky',
          top: 61,
          zIndex: 40,
        }}
      >
        {TABS.map(({ id, label, icon }) => {
          const a = tab === id;
          return (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                padding: '13px 0',
                fontSize: 14,
                fontWeight: a ? 600 : 400,
                color: a ? O : '#888',
                background: 'none',
                border: 'none',
                borderBottom: a ? `2px solid ${O}` : '2px solid transparent',
                cursor: 'pointer',
              }}
            >
              <span>{icon}</span>
              {label}
              {id === 'deal' && (
                <span
                  style={{
                    background: O,
                    color: '#fff',
                    fontSize: 9,
                    fontWeight: 700,
                    padding: '1px 5px',
                    borderRadius: 8,
                  }}
                >
                  LIVE
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* 탭 컨텐츠 */}
      {tab === 'map' && <MapTab onTip={() => setModal(true)} />}
      {tab === 'deal' && <DealTab />}
      {tab === 'bang' && <BangTab />}

      <TipModal open={modal} onClose={() => setModal(false)} />
    </div>
  );
}
