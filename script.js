let quizzes = [
      { answer: "school", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEisYLhbhv5DBJbB-lmQYBqLU0c7vutL1HQN7oYlINtaeksf4PICvOE8WC_nAdaIUTr3qbCEPEcvTZAYgfBjXsCEHNhx689hyphenhyphenSOKhPvvLalteR8FPu75MBqN3BVSxFaf6mVv3-Cmd7ML-b-4PyPbqY86P3E1vO4HClNSyGxEsSHm3RTWVxew-kHWjVfQEVc/s940/vibe.jpg",
 
        options: [
          {text: "학교 (hakgyo)", value: "school", sound: "학교"},
          {text: "시장 (sijang)", value: "market", sound: "시장"},
          {text: "병원 (byeongwon)", value: "hospital", sound: "병원"}
        ] 
      },
      { answer: "hospital", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhaFksj1N34YGlfdKgj3eEVzXDUpGni92osqpj6ryAZMqEYGw10JGNjkuy8GcSECGLZsEezhPF7zVqAE-rQubfTuNVgfACKdiIMHroWshys2jhU5EzvJF0vxZv8XoHZUHmJ-pr8PbdY5lDnuRkjTGmDK0ZQQFuAjiu_tItQbq6-_2yvUhT_KWyswLbxaf4/s940/vibe11.jpg",
        options: [
          
 {text: "병원 (byeongwon)", value: "hospital", sound: "병원"},
          {text: "은행 (eunhaeng)", value: "bank", sound: "은행"},
          {text: "도서관 (doseogwan)", value: "library", sound: "도서관"}
        ] 
      },
      { answer: "market", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhCgnhscvW8QrscntWuUSJs-mO5559ppsQJltRa7jE3zHyhEzM7Q-NiNgOnFvJXGkS478o2TyqeXjiEWRmuuObHVrrvrqFLr7QlNsVh3F2BJbYBtdv6SKMXoGZJEfXvoZYe6GW0Kpy4hPYVuHwPUX6gZmmp4fNJRN-Y0EGaco3WMoMhy_2CnuLDa8S3mkY/s940/vibe22.jpg",
        options: [
          {text: "시장 (sijang)", value: "market", sound: "시장"},
          {text: "학교 (hakgyo)", value: "school", sound: "학교"},
          {text: "카페 (kape)", value: "cafe", sound: "카페"}
        ] 
      },
      { answer: "library", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgSOhyphenhyphenqCNxIFTZZwfUjtva7ciGtoH48agWY2UaflFFDWOoRiQZOyD69PXxa7fyDHIoZanhrWLU3qtSH9vYLm8km-ZSK7bmk9jm7XY23s34NY8lC_9DUhq-szDKoZyQrakaHrTNjt1_rL_2AaFg1XBV1L8r4Xd0Xbz-v7V9ydKXtjWi2ja_hDeqF1VN3FfI/s940/vibe33.jpg",
        options: [
          {text: "도서관 (doseogwan)", value: "library", sound: "도서관"},
          {text: "서점 (seojeom)", value: "bookstore", sound: "서점"},
          {text: "사무실 (samusil)", value: "office", sound: "사무실"}
        ] 
      },
      { answer: "bank", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEigfnAjNkcUAhwkUTyj3s5uwcdL63WA3-ouODrdjGZhDy7qGVgQCFczpSVwkR84SExGJX4Tur4XZPdud9IFbp-rLnAs4gSE_QJ_YoZpA1EkDZ342PIpnrLDA6v6txIXfVLVGZDtohFkt0Cs2BMVyttkpzk75fni8CuoWZgyCN27LGCRhXnd-3rra9Wd36Q/s940/vibe44.jpg",
        options: [
          {text: "은행 (eunhaeng)", value: "bank", sound: "은행"},
          {text: "공원 (gongwon)", value: "park", sound: "공원"},
          {text: "호텔 (hotel)", value: "hotel", sound: "호텔"}
        ] 
      },
 
      { answer: "cafe", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgNiEkDbs05BIPH5cAuLBQkNX_9IHbnkmHS0ii2RnsPGx2Lw_QGyxsfKHUyJlJsybhWq7BVovsz5adaDRia8CAy_8VKjer1ffvbHFluJ0r7yNwkyREBdBPPYzhc1zYs8wg0efqvW53-YJEQAyPk6Q1gzfYjFmf5D7dYq2gSwS3vFEvuw97y1fZxOCtJ1oE/s940/vibe55.jpg",
        options: [
          {text: "카페 (kape)", value: "cafe", sound: "카페"},
          {text: "식당 (sikdang)", value: "restaurant", sound: "식당"},
          {text: "병원 (byeongwon)", value: "hospital", sound: "병원"}
        ] 
      },
      { answer: "restaurant", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh_7s03WRDGOOA8QCS369nyNbf0lrHmPLP6shKfjD0Ek4TpsrGxgJrGCxai9dFKg8ffPZ0lhXiwa97FwWUWq4PlGMMB2mHTTkeEuyfyJ7RBjQ7eZAq_vR2zTZyc_-ymkga759fI4gJtrBaRBP6J0xQi6cqQQ7ayQL4y65Hi-_9qKxSoKqZ9fPCuhIoJr48/s940/vibe66.jpg",
        options: 
 [
          {text: "식당 (sikdang)", value: "restaurant", sound: "식당"},
          {text: "카페 (kape)", value: "cafe", sound: "카페"},
          {text: "서점 (seojeom)", value: "bookstore", sound: "서점"}
        ] 
      },
      { answer: "office", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg1qZtmsTr_jaKt7E4dtZQGzRMT4Oc52c50-TysABNbwslfxDFE4eopcDg3YGQqkyw23wIWmi7NBlgQ9YS_YsSSAX-zBUAhRhjiJUUMlxnBmS9Ap5fEDCV1KtwMnG6a7vZLb9IVtM2XrWfOuIqgE48soULSp3QQBoy1ePJRPIy-M0m9gIeFcdP0unNl-Zo/s940/vibe77.jpg",
        options: [
          {text: "사무실 (samusil)", value: "office", sound: "사무실"},
  
         {text: "학교 (hakgyo)", value: "school", sound: "학교"},
          {text: "마트 (mateu)", value: "mart", sound: "마트"}
        ] 
      },
      { answer: "airport", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhKBZr1lAtX4MLQAexIV8RtJZ5TmFe7nzw7lnKNQwqDHRXpRKGlQ3Fo989FoY-q7JXbE1BiCJElBL8UWGjDg0yuo6wZWJWR0tLyT7_wJuuAxaCUy7azloZXJ1STsS1r_lPQm-r5mvJaud7GrdKyToHHIFokpK4-LgE6rFc-N9JRrX6IGSCzKiTk3F0Wgt0/s940/vibe88.jpg",
        options: [
          {text: "공항 (gonghang)", value: "airport", sound: "공항"},
          {text: "역 (yeok)", value: "station", sound: "역"},
    
       {text: "호텔 (hotel)", value: "hotel", sound: "호텔"}
        ] 
      },
      { answer: "station", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi3C6tvIuAFkwVcS-VNlxzVRwJm7WGncucYsqTk1QrhkBFm7806WBbnLJ1Np9wAD8-axSa8GQPj6lYdopcvn2-rbqRcKq85ikPGFYmYj7pM4Ey-xb5RsiiFnGtugybSKXgKqpihG40OYjIzDzWVTTTv1JPQ1ExxhmFuR4rrY4JEuouNJXjCODx6FgJhybY/s940/vibe99.jpg",
        options: [
          {text: "역 (yeok)", value: "station", sound: "역"},
          {text: "공항 (gonghang)", value: "airport", sound: "공항"},
          {text: "시장 (sijang)", value: "market", sound: "시장"}
      
   ] 
      },
      { answer: "hotel", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4wIBKES0iKc1Q4wYoluSBdvzQ-_UyO_9VzoVTVXpiL6nqyIz0sPNkyRoF_dcYcD9zNCopeCsQjvxGZRMzacEy_j9KWgl_sunWkOSTKPOEMxPKKfUPZJmx5W7Ia_EbhqzqdRxDzCULeth-chjSNpLyrJne4_CkFX_-NWo9UYTBcj1gmGgZU4ZP2JY2RcY/s940/vibe000.jpg",
        options: [
          {text: "호텔 (hotel)", value: "hotel", sound: "호텔"},
          {text: "은행 (eunhaeng)", value: "bank", sound: "은행"},
          {text: "경찰서 (gyeongchalseo)", value: "police station", sound: "경찰서"}
        ] 
      },
      { answer: "police station", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjBnYdq5e_8t8vxPXDIloAn1Uj8gt4WCzA-miUzCpsrkegSfwBaFPWyiSC4ss1B4yDHpsG6cLlUdAzPkJLT4A-pAcl9_YA0t6KSohdce4DXIKHjmuOKLEEk2gv6udJe84xsEgf1-ZKBG04k9Z698Szsq0bcRB4YRFjzKyVfvcwgAZ8bU9LYz8Qoux5E8c/s940/vibe001.jpg",
        options: [
          {text: "경찰서 (gyeongchalseo)", value: "police station", sound: "경찰서"},
          {text: "파출소 (pachulso)", value: "police branch", sound: "파출소"},
          {text: "사무실 (samusil)", value: "office", sound: "사무실"}
        ] 
      },
      { answer: "park", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgEABKM6lsg_UTFbYhGmCqOQaJRDiLONWHyQuDWU7_-pwT2HkhOo3NDApDUb0wRWi_TKB5Qy99hVAdTDaZti5jH6sJQrw54apT7k_JeL-wb2-U9DtHe8sr90W1SJmVsaqKAoUyhiPozaQugEn6Scp6pXVmfTB6ZOJicd5ANH6mczEALJ4wbiImu_SeDcks/s940/vibe002.jpg",
        options: [
    
       {text: "공원 (gongwon)", value: "park", sound: "공원"},
          {text: "학교 (hakgyo)", value: "school", sound: "학교"},
          {text: "도서관 (doseogwan)", value: "library", sound: "도서관"}
        ] 
      },

      // 추가 15문제
      { answer: "mart", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjuH_rO8wU-uJA1iCNtDgqr0mGkU1DGrjTnxd3fuyWRfEd7-8Sy_1DtAiP01LoS50OVRwlmwJ_oR8aN5CIXkVHKkkvUogwYQPSLWVV3p7V59zQgEm4e3nGXeBLMRzk1Z3zq_VoOl_wS5OZ_bgU442IMXMSQ4Ab1OLUWlbu3bvDDP9OY85QCjVU5qMKTCSM/s940/vibe003.jpg",
        options: [
          {text: "마트 (mateu)", value: "mart", sound: "마트"},
          {text: "시장 (sijang)", value: "market", sound: "시장"},
          {text: "편의점 (pyeonuijeom)", value: "convenience store", sound: "편의점"}
        ] 
      },
      { answer: "convenience store", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEidzhRhOZPhfHWHe6vulmIbW2BA3kEza1BmM2w35HrCkQ-TDE0d9pmtw4Y6fHaX5cZhps-5L642o3lUdUxJ_Rt9ggLvDTg3Ca5a4ghf00Jk9xrrR0pXtZWrhvCIwPk3980wGWbC6YOAi7-5nUCfgW2wf7bu15vsVIoCn9G7U5As5aDVp2xLNesxCAulyX4/s940/vibe004.jpg",
        options: [
          {text: "편의점 (pyeonuijeom)", value: "convenience store", sound: "편의점"},
          {text: "학교 (hakgyo)", value: "school", sound: "학교"},
          {text: "마트 (mateu)", value: "mart", sound: "마트"}
        ] 
      },
      { answer: "hair salon", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjf48PolOfVEAjEBhZTGUcn00zHD5bY9QoWlvuUk9gf49qaj4aIA6hRittSe6dC2E4KJH2p8G2ZHxFl_lfueWckxKFYudhFxl5qmKn1AbN5qfIwhIPA4OprNqPUxA6DxuZhnce7ps0BDsuevSdnTSZ8F_RVPANxQ0yRCXhkD3gN3yKoKwkrTb0jTfDkiIA/s940/vibe%20005.jpg",
        options: [
          {text: "미용실 (miyongsil)", value: "hair salon", sound: "미용실"},
          {text: "약국 (yakguk)", value: "pharmacy", sound: "약국"},
          {text: "도서관 (doseogwan)", value: "library", sound: "도서관"}
        ] 
      },
      { answer: "gym", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgNGpAB_rUC1J3uH-Ghr0B9U4uY6CZDxrHr_Iweq3HUKjlWnr7Gp88IiMnMF7nUaC_rUNgq5wL-ueQ2FfyUPrhFbs2pFdzEIwawO06ZzcsAQ3ivj6R1S3TaRfQCpTfKlN04fRJmpbOLDtQ-W67MlX47bL0IjY6d6t1XuNQIeDdNvKNoNyAEiQi6YmLr3b0/s940/vibe%20006.jpg",
        options: [
          {text: "헬스장 (helsseujang)", value: "gym", sound: "헬스장"},
          {text: "수영장 (suyeongjang)", value: "swimming pool", sound: "수영장"},
          {text: "경기장 (gyeonggijang)", value: "stadium", sound: "경기장"}
        ] 
     
  },
      { answer: "church", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjUT6pq5-Z2IIefVTKr_gmcVML8q0VVr1UdE1EQv7QcoORMWWLQ3-p76q80tDNwFbysMfY-7nBpJoxG-XumfkTv0rHAzfsJKdqvhaR7s8MIk5GOVJ1ky_RBAqqJp5R7_NVjYv2T-ifyADXYU1HYjEoEGklXW6GOWNlehzZibcZteI-1ya3cLwlZTJBH2UE/s940/vibe%20007.jpg",
        options: [
          {text: "교회 (gyohoe)", value: "church", sound: "교회"},
          {text: "사원 (sawon)", value: "temple", sound: "사원"},
          {text: "호텔 (hotel)", value: "hotel", sound: "호텔"}
        ] 
      },
      { answer: "temple", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEibSxksrpp2P3Zd54XSuM__aylHea2CWNVDH30xKwWWdKYcP2wxy8q93ODE3eSWz88vdMcjdL6n6suFtkNfdznujCfmanX6NjBUeGK-8nebRghgusHCr53QGRx6WceWwtbqRx50FDUazmz7_rL0ldT6osMo40sVuGJI0XFsTrO64HP4LBqEHc6mtMAgjtM/s940/vibe%20008.jpg",
       
  options: [
          {text: "사원 (sawon)", value: "temple", sound: "사원"},
          {text: "공원 (gongwon)", value: "park", sound: "공원"},
          {text: "교회 (gyohoe)", value: "church", sound: "교회"}
        ] 
      },
      { answer: "parking lot", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh6wQcjIIj8jwX6wqF5UQ73me9Z6oKWPlcngqOZwqlWIuZh14jj71xlPLQWdJPu0-YcalhIClysIAsijkdeidSNVg5UN2M4_CBaGv7FRdURKMJMmEFseo835jcFNXePcQG2ioT2cYxsAuGMKh0pgxvZIEn_S9R_zcdopP8ZUOvo6G4U-SaFG1lykC3DEfk/s940/vibe%20009.jpg",
        options: [
          {text: "주차장 (juchajang)", value: "parking lot", sound: "주차장"},
          {text: "시장 (sijang)", value: "market", sound: "시장"},
          {text: "은행 (eunhaeng)", value: "bank", sound: "은행"}
        ] 
      },
      { answer: "pharmacy", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgWFLoVbkxcLYdoVY3_IezZoP4mHTdRy8NAOOYFQfpuV29maE0UZc692W8g_76GaIeFrIb6PDxn8q_U1Bi2oBCHrTpzzN4DBliwcKEp64EEF3Ufqf3byZ9qAN40STysdUJiT2-wt588xjPzeavCmta4fUz7a4YZPYzsGiOEjmjnILgo4FDhGMAyxvN6Uc8/s940/vibe%20%281%29.jpg",
        options: [
          {text: "약국 (yakguk)", value: "pharmacy", sound: "약국"},
          {text: "병원 (byeongwon)", value: "hospital", sound: "병원"},
          {text: "마트 (mateu)", value: "mart", sound: "마트"}
        ] 
      },
      { answer: "bookstore", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg913wFF7Yg2hJcZ-_qHNheJA6gzpxCqh40eBHHYPY6R7OdtmlBDPQBJ0Z6pAnkHwFyywvRHMPrpqJR6vwlbQ6rSvcywEnTUcpdUbyah3iDwVGgCif4Fpaoq0IwrCmW6Mcain41D7tu4sGHJho-2Q3J3HITpm1OrFlRi7twraNyPJPgz0v57hsd072hUys/s940/vibe%20%281%29111.jpg",
        options: [
          {text: "서점 (seojeom)", value: "bookstore", sound: "서점"},
          {text: "도서관 (doseogwan)", value: "library", sound: "도서관"},
          {text: "미용실 (miyongsil)", value: "hair salon", sound: "미용실"}
 
        ] 
      },
      { answer: "playground", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgy91NJGnq957-gLNfqQ6MHh15yW9nVrfin80oxcfi59HD6DGaKji5d4VF1AA3Av_yKOAKHQpkzvnrct6e0CeD3jVbvVwcIi4lS9tTjLHYNYkMSiroUCOYxx48IZtR_3fxQVURPoFNCGf9LfRLzIsq3PnpMJ_zJqsPbuTim7gMTNenJA_b8BI0Fp6RbKeE/s940/vibe%20%282%29.jpg",
        options: [
          {text: "놀이터 (noliteo)", value: "playground", sound: "놀이터"},
          {text: "학교 (hakgyo)", value: "school", sound: "학교"},
          {text: "수영장 (suyeongjang)", value: "swimming pool", sound: "수영장"}
        ] 
      },
   
    { answer: "swimming pool", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiAaNZe5o18hQxbbCSXkwxRZCzSHaXMXiD07mX9-obUMbIAXV_PhyGLKOF3xkfWt6Ac1t_Q7e_0U3-j9J9fyLpEyHsRbnQ3pbP54bQYWRsNvVP0x9HFQ0-u-AvYFrMPpQrc1UrE_NZqIKjGC02qTKJk24Y-pskNIPUXpLcddp8s29ZB3FkzZRN1wLP8gZY/s940/vibe%20%282%29222.jpg",
        options: [
          {text: "수영장 (suyeongjang)", value: "swimming pool", sound: "수영장"},
          {text: "헬스장 (helsseujang)", value: "gym", sound: "헬스장"},
          {text: "경기장 (gyeonggijang)", value: "stadium", sound: "경기장"}
        ] 
      },
      { answer: "stadium", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjztpYWtreesPFiaitzKCqxRbrlvRPw-ACCJsfwK_tioZgimirP2MTKz-y2khd7vEP5OLLzREJvFIAs6L8A7cS8quoi_WV3wF2Tdc71Hh46vXs7seOuasUjc9EH5OQ1vZ4dy-2yEp7jUVro0ScK4E0l0r2wwMlmEtBAFIV_Z6R3DaAQIPkNVSz4uj-vAQY/s940/vibe%20%282%293333.jpg",
        options: 
 [
          {text: "경기장 (gyeonggijang)", value: "stadium", sound: "경기장"},
          {text: "수영장 (suyeongjang)", value: "swimming pool", sound: "수영장"},
          {text: "공항 (gonghang)", value: "airport", sound: "공항"}
        ] 
      },
      { answer: "beach", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjpaWtbecCIEk1cug9SSp1kGECpReBPiLSQH_P9Fz-yVq-qKcqYNNh-mEpipiMKJj69lg5cS8gJHjDwo5G0G4z_EMYt_BTC72ruwYiCk1YkLKQEyu8Y7Bb2A-AYn5mo_f7pIT0xT954cYATcAQegVrorVAy0lmKBWTFvmAB6XmwDt2qiJSqDGSw7LF7h_c/s940/vibe%20%282%29444.jpg",
        options: [
          {text: "해변 (haebyeon)", value: "beach", sound: "해변"},
 
          {text: "산 (san)", value: "mountain", sound: "산"},
          {text: "공원 (gongwon)", value: "park", sound: "공원"}
        ] 
      },
      { answer: "mountain", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgjWTXh2IrXAnclnrySXvwT38BJF4TgXRpp1J7iRozkMei8gCSVCVtZjarZRP3oY19dMNKUA3S0_CVxgh82tv6CSuOuKYECPbvSet4LwM9zW29pWRUWpR_dM1zw4lxZYczp7hr9yF9RIAjQgVZX5kDC5CQrYJ-xyQlncrTeu-hF4EPZ8oYm6mOElOaACe8/s940/vibe%20%282%29555.jpg",
        options: [
          {text: "산 (san)", value: "mountain", sound: "산"},
          {text: "해변 (haebyeon)", value: "beach", sound: "해변"},
   
        {text: "놀이터 (noliteo)", value: "playground", sound: "놀이터"}
        ] 
      },
      { answer: "police station branch", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg3MDp6YwzV2i7Ip2Z9w1-VH4HMrig0t2PzeZnlzMbLEZFJYX4LFNzK2Wt2Vv-J4I87XrjhYpZhmcQAWNfbr4tZY-1iaOaoM0cUesn3xBsueRJr8EtgkhglZdI0yPH8h5nCz17Ursm24reT2j-yV9zP5YBXU9as0xHhFQd2JcvZ2H5v9i8Y1yGcM1Ezzng/s940/vibe%20%282%296666.jpg",
        options: [
          {text: "파출소 (pachulso)", value: "police station branch", sound: "파출소"},
          {text: "경찰서 (gyeongchalseo)", value: "police", sound: "경찰서"},
          {text: "주차장 (juchajang)", value: "parking lot", sound: "주차장"}
        ] 
      }
    ];
let currentQuiz = 0;

// 배열 랜덤 섞기
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// 문제 순서도 랜덤
quizzes = shuffle(quizzes);

function loadQuiz() {
  const quiz = quizzes[currentQuiz];
  document.getElementById("quiz-img").src = quiz.image;
  document.getElementById("options").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("nextBtn").style.display = "none";

  // 보기 랜덤 섞기
  let shuffledOptions = shuffle([...quiz.options]);
  shuffledOptions.forEach(opt => {
    let row = document.createElement("div");
    row.classList.add("option-row");

    let answerBtn = document.createElement("button");
    answerBtn.classList.add("answer-btn");
    answerBtn.innerText = opt.text;
    answerBtn.onclick = () => checkAnswer(opt.value, opt.text);

    let soundBtn = document.createElement("button");
    soundBtn.classList.add("sound-btn");
    soundBtn.innerText = "🔊";
    
    soundBtn.onclick = () => playSound(opt.sound);

    row.appendChild(answerBtn);
    row.appendChild(soundBtn);
    document.getElementById("options").appendChild(row);
  });
}

function checkAnswer(selected, displayText) {
  const quiz = quizzes[currentQuiz];
  let result = document.getElementById("result");

  if(selected === quiz.answer) {
    result.innerHTML = "✅ Correct! " + displayText;
    result.style.color = "green";
    document.getElementById("nextBtn").style.display = "block";
  } else {
    result.innerHTML = "❌ Wrong! Try again.";
    result.style.color = "red";
  }
}

function nextQuiz() {
  currentQuiz++;
  if(currentQuiz < quizzes.length) {
    loadQuiz();
  } else {
    document.getElementById("quiz-img").style.display = "none";
    document.getElementById("options").innerHTML = "";
    document.getElementById("result").innerHTML = "🎉 You solved all the questions!";
    document.getElementById("nextBtn").style.display = "none";
  }
}

// 한국어 발음 기능 (TTS)
function playSound(text) {
  let utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ko-KR"; 
  speechSynthesis.speak(utterance);
}

// 첫 문제 불러오기
loadQuiz();