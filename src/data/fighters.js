/**
 * Plakoro 實際寶可夢與招式卡資料庫（含啟程套組／探險盒 01 & 02／進化套組完整招式卡）
 * 可直接選用的基礎寶可夢共 23 隻；進化形態僅能透過「進化！」招式卡於對戰中進化登場。
 */
export const STANDARD_HP = 120

export const ORIENTATIONS = [
  { key: 'stand', label: '站立', icon: 'data:image/webp;base64,UklGRmoEAABXRUJQVlA4WAoAAAAQAAAAYwAAYwAAQUxQSNQAAAABgFvbtqrqID1Qg2sPTg0OBRBBXU7s0gQFuP5045x7xrkh40eEwrZtGzEdN+QEeuOegiFKgnJg6NNX7gU4hSXLgGMgcuCXLAGWvsSBR7I4YPp1z8Bs2BW0hOm4plCs/5pzDNV6zxwjKNd5NIR6berDAi38RFk97DS3Xj3QQ0NzFXpT11z+vabmav87Z8/uwY4dih27IPxEOdpQy3vSX5vId9Zelx4CF9316EXwT3MDehNiz7AraGlwjMdDguL8Yz5+yRLsIzBhyTIShyi44xSVLGd0CFZQOCBwAwAAEBkAnQEqZABkAD5hKpJFJCKiFJregEAGBLSAa1hUF5D/vHab/ZuUNPd/u3jR9mfAc+4fgCeP/1X/S2x3HN52X+P/aPO5+Uf372D/1V/5XSAexz+tx8QBaLq4l7QlD02AyMleecfyFeClcpWTy8ZDGpxB31dS+09hsCF669KWynt+WjjuwY1GvyPOH70GX2G8/ydJ3hZEzo/yG7IHkt6EVcGqgvaSHNnv0DQkg0N9ah4FAZlz0QYbXm5GCA8HlNPsPb6Qqg5X3t9V/HGB2B5u0AAA/vWO/7NYloD1XCyORzmshWrE+BDl/OcialalWO1HekMSaj6QQ57om5nGM6tGxJogLPVTGqUAS7Bm7Zb69mlCColRGIvjCVdGMPv54P9RoORQi5t2Z+/a9IY6YzLqqyJ9zhioW9P96dq7sPIQzWDSXrIGYpw0YObQLOQrj8Z0s/FJ4x2yGdZhN8puIhxq6AiZaE4wlc9w0X54MkVs8bsPiM73T+g/gpsloECsvLMOd7u+oeWJf3W+RgeeIB9MzsQcTzt7B1gb8eVRTe1KAcgiO4CbVLiqqn+CD94a3RTXf9eWTUprC3YkGa+uCHWEflI+O+ScSgvp+sfiC1TKJCcMR99yl/28zVraboQvY+XYhDsAqBWEhcVjlYDIJbUyR+PlIW+ZqEKbhnMlnoNffSkLvA36VJ+ziTA7bsUnAWVZsIlvRzoOjbq5yVRNl6tTHgnmJopgCyrP8yifU4OSoKTEoUi0DTZBW10w/6hxpwz2b2cPmLIj/LnU0tdg3i8FLWx4+ramXc/G5BjAGrizVSGCHtdAb6W6Y5RZNORjY59DYH8BNr72X7QnjMcmmAEiSC0mP7uC564ZpnjnkkOKfP22vmD/oZ0+7eedRNbpDoMfiS9KxKkc6E12vAz+5u13pqunpNTx5hKnggHrW1wbIgbnEj8rpn7InNioz3n7z2hJGrtWJFccFLcgSmMsDTpqC+m5g9MpKQgvEJNvyJ8gASUbg/+9jSdMkh+xzxad1WiO3skxlWeFT3o67vk3WhJDSpfnTG+NeLupcTBBGizmCrV0NrOzlMrfyF6fz7ehOP7YBscTWxLTqQ4u44oj17+yQfVamUKUEIbrHAX+gPmz349kI6cgEZdfLkiJyNfD3XZ3dHglLD4cssMGo7dwz8AAAA==' },
  { key: 'upside', label: '倒立', icon: 'data:image/webp;base64,UklGRiAFAABXRUJQVlA4WAoAAAAQAAAAYwAAYwAAQUxQSA4BAAABgCPZtmpl35l8IKUYgbun1JeY7/7H4RLiEvkYbBIuL8bdDvbeO3Xr3AyJiAmAff2asRUat18z1uG+Spy9Og0QZ9VVjVg7depmoZqLKvE26NTEQ1VHFWJezmu8wkQVBzUSvGZTJtHL39RJ+DqAColfQYEMmL8zwdWhCfYOTLD7M9GlCc52LMu6kOzcsqxNpZTKSpZUSikAiEkWgm1WsuT/0AKSjX8Z9nq9s5JNer3eoScy4P2hCfYOTLD7M9GxCQ5uTHAZNUEUIflCAMLShfA1JFsQ34e43vR64wrCPsz0upjXeOmVKQSnIR7yQONG4p2A8whPp07dPGG4DbGM6DTGEoT73AZjs04tG4w52ANWUDgg7AMAANAYAJ0BKmQAZAA+YSiSRSQiohbariRABgS0hEgTw0Vg/qvbT/buUiPX/x/lZ/XflA42W8P9P/QD1K0qeNXz/c7P0L+vvwIfy7+w/8ngRP2ARyiS3qxZR7qmbmAr2BYv50bq4uJ0CjKwlUyTDJvVDpMudMSDmoPZh6ffQY3xjRftNj0WYzyHDWXZG36DHr6EFyykqVZKBR/z6z+XQzxIeKoD45Pc1oFXIImXXPuesOkpKYoxQJR3t/um4Mo598OvUgr6aEWOVxqOTyxqye8IAAD+6SDCbD12+Vif0tnO2BG+7Lyxi/PjV1Ioee0OkRvq/2lStuvaX1J69HPgzNkbrjczCF2YwRjHWMIAIXb45uCo5Oqfnl0F68zrKEIbsZ1CD+323NGaftm9O/7lOhICfHS9oM508ce1LaRMe0DUY+lWwi887xz2nkSUyvnh414gC5/OR4slQLXmHVY+DKTcLtfhmqj8QDOdcVDj6EpzwDyt23YedmOS/0vd1PeahzRjp1jMqNTrrjsO45aWNR8y9BUaLFrpuPKyHb2CFwUgx+qsBn368Z1OQPo/LVW93WjiNsXp0T1VIPcC/F0qK87e/C728tgy2gD1uf1Z0BcVJ7jJB3KcEleL4bwPz310cwDQsmjqhg2RdgMlxUephMskvE9pTxn7Z6ZdhddhLef2HyxNxegdu3SiO7dHp/+W7n/C0VaH0QaO6/qbzbOOd+7eHhS9++SwXIxy4dmLcaV55in3pGcl7LGFidziyjatanFwkl7LJW8riMe8mwvNfaIt/+vFkBQ2UnJRRL/KcbguUrXneGNtjoJKokxB1jHS3kfqyUE1UQK0fccfe3k8TIBJFiQv6axP42wEh3EECX8ZZIWGpfBO4HM4GuRmFM+H/XdhdHyRKW3kcH1ZEwIZdkapJGckX+ozN73jgaJ6oat12Oefe+YnrjBnNUaEizt4JEhr1hElitrawYB5ApwdSuH0l+L0CnTnAtSxzVE1vtprKKuQUqPLUmLHZzKMypGpOh6qC2mvDB5PMtDRRROW4BtsC+D6FarpwlVWDdCRUatGFW+f6jWpb0a2bHW3nGUpyJixtthERI8f2qXce1RqIu39o0ANT9U7MnzbBaGAByEHny5r+qrVSnEPlZRUqQO23SMR+MIeMSCodVrVoabHzM6uY56rqeQjPb6hv9r6u+eIi2qrJqitceV8W8OfFQy5PcVT6ZXGrr4jueQHtLzN48Aoj/unNE6mXz9/aBdrUhWUWqEhj4eyGTPwROS9YcFR8v1YwxHAVfNzDAMgy4BQ0JlGR7/KOfzNBxbGLN54ldoDCcj/q7uumpvzLT5wAAAA' },
  { key: 'faceup', label: '仰躺', icon: 'data:image/webp;base64,UklGRioEAABXRUJQVlA4WAoAAAAQAAAAYwAAYwAAQUxQSPwAAAABgGttm+Lkm9sKDrVrvMSh9I4unqxdAn3kYqCfFnf9sdn9z5x/OiQiJgDm4JpxFhbPXTOGSN4izoJNReIsJ/KIddGmNAsFCVrEm7Kpn4fKsZrE3K1Z3GMiP4ZHgpcNDRK9+Y1PwlcANEn8JgJyoEdOvHbBzZULrn8mIicea61vJDvVWp8opVRFspxSSgHAoWSzMJYky/0PbVuy4S+z6XS6K1kznU7PkhOvXXBz5YLrn4luXHBDTtxyQYSNR/E8AOPShfhak62F7yckC2BuML0dVWr29rg8xB3hoQFY3M/kI/4Bz6JNaZ4AScdYlmxaZvGRfLvN2G/TQJvRgxlWUDggCAMAANAVAJ0BKmQAZAA+YSqSRqQiIaEjUz0QgAwJaQDStKjPLXTy5SI+5vAPkA9mcrNxwTkHOnpI5kXkV/J/85+vvwFfrB6R3UX/scXL+BFxey8KIcps3lgP+rk/qBQ48kWNZdvBYw8ejMQt+QURrYH82kKaFLJHXSH5Dc2FrHTW1hh2UvvTnP/VZTYYIwFrZJyhbuqWeOFAESp6hDL1p24R2IQxnd0lMsaaifP5e7c3653vPBNs8/a/AAD+/rHjvKTj9MEv8XIjzrbX/Ca/zvrufL+Lrv/9yh5Bm4/bwcX+THajE4c+YarLrriF/01+5jx9bjndkQt8mX5vNM//IwJxVuivzJWzML5HXyVCGh39BywE0I8uyrmR6j4wFDzbmlhsM1cu73GngBH//DixCM5BwJeo6qQMpeypypkVBQzGB9Jc6S0YQ3YzB6yIIB/M+QnaR/Ovw17h/pYLB9m/zrcRtDKfcLMtSmS0n9LPDeWsP8VfqeveFjhx4AKUEnT/CAHK62XB6x3f2e6YQWBBKjTvhJiTub2BSixCxH7FkVLW36W4ocONY1VNYqhpJLSE7oUq+OzQU56QJhsjaz9vNhSTUC6y2sYPqFLTlAF5Y1nba4mxU7X7G4Lax8qmg5rmHfiJocGGa2vAzINIfrQAdn1yfEan/bDQ6j0312CdQY66hW7NLcyTfQvtm6ZfuWL/VKHoQ3pjnduZ2tTFue3exnoEK6Odu/WHFTfxcJm0iuftC/6c/Yvv1S3h07v7nTB5rdjhj9HhmL5vLBVkrQbXbvt2KjZ7eHlvIzLUleHvn/yxgfZz6CjOk5XbKf7UN51LgBd7PM2rgPwwVmlqnHF+v78URQHbE6VZGe8Ux9giFPDSomV963tfzLB90cW/Z7abFOrX/3kD3dreXksdLvLc8+DmTKy6y0uKycoVIWvGB2Uj/aZODvLve8A/afclHmu+yNQ0nj2kyKv/FLve3LLkSb8eao/ZaHvhGu0NymiKIYPKty2m1QNPr3d68/8AahxANfeDD+GMCWgAAAAA' },
  { key: 'facedown', label: '趴臥', icon: 'data:image/webp;base64,UklGRhgEAABXRUJQVlA4WAoAAAAQAAAAYwAAYwAAQUxQSCABAAABgHLb2jLlQTuL5JI1j31MYoj6N9zdGUkkd3dvDhmaW5qGywjO94TPnvWu92tIREwAKLs8hN3AcOSVR/spaLcj5RxLsUjZr8mJpH0shb1Q4HGEOjvSjoYyHPlIgmuqnEj8dsew20uDh5FKduT4poIDub4UJbEj57cBwIHcX4irRh10H+gBbuqB5+euXT142ZN8cg4TBUHI++DYrCAIRgAAK3K8ERSzedb+PzQDz+olJcPDw1NvHDseHh7uukREFDkmuynhvefnrl09+NjXg9d0PagDK/e+SwEgTeRcLkgN3zz7LgN5s8ixbFA2iESrqQxnvBF1g1qzSNMBDAd6aWyg3iiSDLMU7SdpBa1mkg2WEpDSBtozVwgLWAqfWdFeB8pWUDgg0gIAADAVAJ0BKmQAZAA+YSqTRiQioiEnMuwwgAwJaQDUSvmKOv612pfyjhXcps+V4Z9pjeFsUcQGlKmN+Sr8p/yf/S9wn9Vehm9lz9VTOaqFjYW7PjVaTcPWToze40I0BFSHOsxO7H+YW4y/IuqFveGpcHNSwvslPm981LJMVHYF2167JfcRx6I3v2sAnT8cg6/g1m0Aomxmk0qjccFb6YajhzS8/NazWqHyKLgzl6PvycTzM4AA/uNZoyUhB2TVtDXt2pW1oW1PwOTuf7Z9uGylKFxX2eMuOr/Uc0K4BS0a5IxImjEvaTnxRsM3BWgj4qPPZYwn2TLmYCg84/h/AFoXdUPwHYf4SXIs5qFch2o/R8or9rOsnWp47K0lct/Bm8kJCXvwqV803fADTwtf+yD0WuTsjibvwE3veax2CG7Gdhb+TeG4vvk0Ti9dADzD35DC0cUg/YSoToFYKVUW4/pHU0NKx9ZQroQU+Vqxg+c1VufBF6FteF9F+8HJqwOn3vhrjRvDejm4LA5gQ0woPfQR5+vqTUDSqP/TEHav6SWi6SLMsMOHTHR7/Bx5dYtdc39jfJH7RyfpCX5qhPQ6ZtnMSHVbZowqufNf7NAKgx91fDsJKHz+kP+9/cwzLAGJ1BVbV+wVD/Y/KP9wL0sTIsBoJxZtfl2N6/0AEwMdoVI2QjjCNF93SX7FeLfhx/qOdZXVVI23zRMWQ//66DGon/xNxrCrgcme8wfVS8VYW6bj0kpq4FC50XqWHomx3pH7hi3ocaGJ9Qaff8XtsFK+Xv5OmK/eeL5HtUaBe67tBz6tJ1qBf40x3kADZCvqlpue9hu+BYszvGq+sqEvZcaqhI7gr5UanCSyOfFoNYuaZ+dDjOj9vQcaByEqDGk1Y/oS+btO7/+pnlTtXDGiXr81xzhb+jjBufvzNO5w/vIy9uF4z872imBIgoLgDREf5DCcb9QbAAAA' },
  { key: 'left', label: '橫躺（左）', icon: 'data:image/webp;base64,UklGRhAFAABXRUJQVlA4WAoAAAAQAAAAYwAAYwAAQUxQSA4BAAABgOMAkOJmDGHGib8UTulPhJmhondQz4zrSCmNbZjpumgMEzrfaLUurUTEBIBt2bnl/LUWNG62BFfBcUmQJX06+Vly20l5jCWpWKcGEd5OrzjEop+1bo1bkiK8k05FjGXjFzca3yZkeNuuKMwG3/6rPMJG3/pVFGbDbwOUhdj4mxDhDLjNWVGJiMxGRISIuGKyRUREAIBuk7WD7YzJJv6HNmyyvl+IiAsmm0VEJCKKmyxBRMRZUVUmUDkn5lM54FamU24AyFVmU3nw23NqMuWBv3OUUOr2RuOnlFAgF+y9Sobq3Bq3sazyQro5AZki0Lhe5iwH0s85lWCfTn6R0xxw6tmznL/W6tRsCe57wBZWUDgg3AMAAFAaAJ0BKmQAZAA+XSiSRSOiohaMZhA4BcS0gGguIw/2Ttd/mfJ2H1v4PwSfCP0zeSP/D76Rij/G2yDG753f+v/ePPp+Wf3//r+4d+qX/J4E39SUSoc2ttPSCI+nFsVBu1Uyd6jzlE77flaec1WpEPOJg0mhMdtT02plLnox7JcPM53q84LyHQiRDhiO5svvMlfD6HOG17Jxlql5P+zNbx0JmmA9KHP7pix0uwjzE+DSIaqelrgekvmKZPzqT2BeVrZlFXRHflkEg0vTxrs0d2hgzNYvCXRdvlx0gAD+6YW0JQVYSa2xk+OaIAkMox5f07Tk4XloHALlmKGpFzJgKNjXHeHFQ/nuzhXCCfOn478c4Bn+Phx7pwSS5tJH7wlE1y8kOpBiaG9IZobPcvugVfoaBMaL+fMImtU1PtEsKJH/XemdVLZ4fuRELTuf694py1p4yxij+tNTY6+VXhF2faj/xc5dqiWE2Fi3YNenADwN3Rvae5XaNiIf2ih+34mNw/ah2eutBqw0jjoZfeP/cI/Hf9nE2YvZhK1IfJMf8XQVAZ72B6OIvRMA1ncek2CivhrcVzUHB7G0kDfygi+bVVVoQcNZOwcOm8/ZfWh+/of11m0EId7KgGS0JtxktVqC9C3kFVqVeX/6eJCvXNjhYxcTB6ujedGTJUEodMBxZwlZ4z3Y+MKAUE3y29KXzRWrxbCfxv/LDlZS1aqcW68PX4PU76i/lmAhjBUVdK81V5NVbmOO+bY67DXSaCCUM7N+Za8dMinj3bTtUUFCARUy8e4hvK6Nz+EP1IOvDvQmrYo1oHkpVZn8mchahNWUuZClnb3Bto+7PiC66G6FOzv+j549dJIPVu4SPX7euxs2Gm0NPrGgJPsZmoN+3zR/1BOq5pO+NRhWxc0jYMW1kmAfuuoqH/PTg3wSrvb/FURpDJykwV6kgHK9DahgMF8qbVAonTn+pSY+c0Fc2bLny9N0DV5Ow/cWx2oYlLuYA2eRlocyCF0DTXFCqrQU7pjTcWCUF8+8JI4dQA5J8xCXCrLKsl1iWhqP59OnLNGZ6jUTtKXoN91z3+yqF4+F0iWkesj/fZfXO0kqiSfU6qANNbvh0Nf44s4jYcOmWuc63CXL2luOXDDYTy6AHI3kHoB2IGTz8KCiJM7Pe5nwkyDxht7BDVjhS3r0hqCTO7hFtTFFT317X+Q5hFPbj38iir0jxCH2siZON0c/1pRivgaeZP5cvv2lpn+L2Ob6sjXgVhNxA6N0vtk0l+fs3tlFaOBtVCxBGA7HvDOr6kY7OawoX4TFm+GDbeCPkh97j14IAAA=' },
  { key: 'right', label: '橫躺（右）', icon: 'data:image/webp;base64,UklGRuIEAABXRUJQVlA4WAoAAAAQAAAAYwAAZAAAQUxQSO0AAAABgCPbtirldANjcCbQERbpBOwbGknu7pFLzgQ0dhiDXpx5dIRf7P1369XtsIuImACYh/YEq+Bw6Z7gJuwDluxwqZwle61CFm1wKSXCcxYey5a5lCfDfbECln1eHXV4XYhnYngs/MYaDhhCVr3jD4+V3wAQsvrt8DgD7nLWYCKitGZPF0QEAIeaTcF4rNm86VSzxf9vHWs2bzrUbPIXEVFas7szIuKswX4maEWoXycAX7sIv0PdOvG3J/fm8LtYBHMg1Z3vcL1UD+J6QtVwuFCoCfFDmQaXUjJdsA1EOlwqF/FgP7wnWOVS6Z7gBMwAVlA4IM4DAABQGQCdASpkAGUAPmEokkUkIqIWOh5EQAYEtIBpWlQXi/+5ds39k5TT2Ayer4zyu/tfgztZby5xr+jYYB4HxcT/L/u35He1z8j/xfsIfq5/yOxP6Dv7IIksOVgjHMZVRW2a665d/O+ayVqTyiJ1qeBe56/+wbEqCIl5mLjN6jBD93c80vwEhi6UQhC0f+OB9hISbCT4WXtruNsRu1AqdXN/E4+rKIhUGFpN3URFojZ8yF7U8hStO2jUi88kdxQ4RjMwId+etbfAMOSXgdO5z0zlusgAAP70kRk8/0RnvBYyPmqXzFt+8mLL9/70zMfxjufZ2pT71+/8Du8hf8yBL0rXCMEY0Ww98pi95dJkTZks1unuss+ruazD3sISvr+r3+Oh3Mn8FHFSyVSet4nVPwz1ZF/RsfW3JD6zLjPLGr+Mo11Zfrg5Z9/maUk2F4olJnhfSu4ayb0FCvO1YvQLCqqZ7dA8iT45w3mXvqW7mhQFrv43y7lbTaWBGEB/VP/2zj06fLpnn4iY6UHVXS1IG4Ea2msvqz2LmfecvhaOb7QXJMpMrstkq80Gp82gSY6VKEGD/9l0IZh+7CcvbiMKahYgB8z6tWZoCjuoHhr/zZ59h+OzaBau1eO/LOk1gGP+QtzfN8f/nDfzObyq7DUw32x9zZ9x/NUSwNCUaGlADG0qB0zAevjVkQi5edM8g3zfVTJgXhhYLOzpFQ0dMyErWVAOlmztc6uVa7LVL/loyXyGzzW3i9qajhxwH8vq/WgAxW+88s/rLuG73/Syn1bqgYD4jXTT3OiasY+rHxcl/jHpK8yCafpX70t//VM+nWXGKWXo78VVrtv4eK/+QNLur/DlpHwaPO0LwEiE6Q1X9fdrYKRahLYuJRp75Y05caOGvNBQ+xKusE0XUwn3t/5p/5jQ6cpg7zmK6WBcYQ3mn/yBwzb5ATWvSgMLBcpGh+6kiWrWQFA36UQBZvM5ddy5/G+BY4TWm5j1r7PzR95PKaNK6JFP6j8K5qn/NP0MQAP1MHy4FeIepLCGCUSpZeOfK6rr+ug2GZAHlNvdbIFFXjEUwWjTLMOdhGuRsKaQakIiJNfpg2+C42uEogHnFqlSCvVQzEYunugoLTpteXuTFf9CXKvyJKT8hhR3AYSzlH+l+oiPVbC//MeWFx0CNtecF8xwVdy+4gud1HXy0OUcjHb0xHdmE9rwX/4e7uuXLFdya1o//ymfjpnKr+vcvZ51fR2Qe3QizgFGBw/k/jaOKbX+Pn3c5zwojAIgL5FFMBMk98d+rc26gDsNn8EBIAAAAA==' },
]

export const FIGHTERS = [
  {
    "id": "bulbasaur",
    "code": "STC01-001",
    "series": "starter",
    "name": {
      "zh-TW": "妙蛙種子",
      "en": "Bulbasaur",
      "ja": "妙蛙種子"
    },
    "image": "/images/pokemon/bulbasaur.webp",
    "type": "grass",
    "weakness": "fire",
    "hp": 120,
    "accent": "#4f9a65",
    "moves": [
      {
        "code": "STW01-001",
        "name": "藤鞭",
        "type": "grass",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW01-002",
        "name": "飛葉快刀",
        "type": "grass",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "STW01-003",
        "name": "寄生種子",
        "type": "grass",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 10,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1。你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1。你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1。你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，能量骰子數量 -1。你下一回合，能量骰子數量 +1",
          "right": "對手下一回合，能量骰子數量 -1。你下一回合，能量骰子數量 +1"
        }
      },
      {
        "code": "STW01-004",
        "name": "打草結",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封鎖對手的 1 個招式",
        "orientations": {
          "stand": "封鎖對手的 1 個招式",
          "upside": "僅基礎傷害",
          "faceup": "封鎖對手的 1 個招式",
          "facedown": "封鎖對手的 1 個招式",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW01-005",
        "name": "突擊",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 30 傷害",
          "faceup": "傷害 +40",
          "facedown": "自己受到 30 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW01-006",
        "name": "終極吸取",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 40,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 40 HP",
        "orientations": {
          "stand": "回復 40 HP",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "回復 40 HP",
          "right": "回復 40 HP"
        }
      },
      {
        "code": "STW01-007",
        "name": "酸液炸彈",
        "type": "dark",
        "cost": [
          "dark",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "PRW01-1-08",
        "name": "芳香風暴",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 50 HP",
        "orientations": {
          "stand": "回復 50 HP",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW01-001",
        "name": "鉤擊",
        "type": "grass",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "傷害 +10",
          "right": "傷害 +10"
        }
      },
      {
        "code": "ESW01-002",
        "name": "迷你吸取",
        "type": "grass",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "回復 20 HP",
        "orientations": {
          "stand": "回復 20 HP",
          "upside": "僅基礎傷害",
          "faceup": "回復 20 HP",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW01-003",
        "name": "種子炸彈",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "ESW01-004",
        "name": "進化！",
        "type": "grass",
        "cost": [],
        "damage": 0,
        "effect": "evolve",
        "isEvolutionCard": true,
        "isEvolutionSetMove": true,
        "note": "同時擲進化骰與角色骰，擲出進化符號即進化（HP+30、能量骰+1） / 即使進化失敗，也能再進行一個回合。",
        "orientations": {
          "stand": "即使進化失敗，也能再進行一個回合。",
          "upside": "進化失敗（結束回合）",
          "faceup": "進化失敗（結束回合）",
          "facedown": "進化失敗（結束回合）",
          "left": "進化失敗（結束回合）",
          "right": "進化失敗（結束回合）"
        },
        "alwaysEffect": "同時擲進化骰子和角色骰子。擲出進化符號就能進化，HP 增加 30。"
      }
    ],
    "canEvolve": true,
    "evolvedName": "妙蛙花",
    "evolvedMoves": [
      {
        "code": "ESW01-009",
        "name": "能量吸取",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "對手下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -2",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -2",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，能量骰子數量 -2",
          "right": "對手下一回合，能量骰子數量 -2"
        }
      },
      {
        "code": "ESW01-010",
        "name": "光合作用",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "再回復 40 HP",
        "orientations": {
          "stand": "再回復 40 HP",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "再回復 40 HP",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW01-011",
        "name": "飛葉風暴",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +50",
        "orientations": {
          "stand": "傷害 +50",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +50",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW01-012",
        "name": "花瓣龍捲",
        "type": "grass",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "每有 1 個草能量，回復 10 HP",
        "orientations": {
          "stand": "每有 1 個草能量，回復 10 HP",
          "upside": "僅基礎傷害",
          "faceup": "每有 1 個草能量，回復 10 HP",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW01-013",
        "name": "毒鞭",
        "type": "dark",
        "cost": [
          "dark",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "封鎖對手的 1 個招式",
        "orientations": {
          "stand": "封鎖對手的 1 個招式",
          "upside": "僅基礎傷害",
          "faceup": "封鎖對手的 1 個招式",
          "facedown": "僅基礎傷害",
          "left": "封鎖對手的 1 個招式",
          "right": "封鎖對手的 1 個招式"
        }
      }
    ],
    "evolutionLine": [
      {
        "stage": 1,
        "id": "ivysaur",
        "code": "ESC01-002",
        "name": "妙蛙草",
        "image": "/images/pokemon/ivysaur.webp",
        "maxHp": 150,
        "diceCount": 4,
        "moves": [
          {
            "code": "ESW01-005",
            "name": "葉片撞擊",
            "type": "grass",
            "cost": [
              "grass",
              "grass",
              "grass"
            ],
            "damage": 20,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "傷害 +20",
            "orientations": {
              "stand": "傷害 +20",
              "upside": "僅基礎傷害",
              "faceup": "傷害 +20",
              "facedown": "僅基礎傷害",
              "left": "傷害 +20",
              "right": "傷害 +20"
            }
          },
          {
            "code": "ESW01-006",
            "name": "催眠粉",
            "type": "grass",
            "cost": [
              "grass",
              "grass",
              "grass",
              "grass"
            ],
            "damage": 20,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗",
            "orientations": {
              "stand": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗",
              "upside": "僅基礎傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗",
              "right": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗"
            }
          },
          {
            "code": "ESW01-007",
            "name": "超級吸取",
            "type": "grass",
            "cost": [
              "grass",
              "grass",
              "grass",
              "grass",
              "grass"
            ],
            "damage": 40,
            "effect": "heal",
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "回復 50 HP",
            "orientations": {
              "stand": "回復 50 HP",
              "upside": "僅基礎傷害",
              "faceup": "回復 50 HP",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW01-008",
            "name": "進化！",
            "type": "grass",
            "cost": [],
            "damage": 0,
            "effect": "evolve",
            "isEvolutionCard": true,
            "isEvolutionSetMove": true,
            "note": "同時擲進化骰與角色骰，擲出進化符號即進化（HP+30、能量骰+1） / 即使進化失敗，也能再進行一個回合。",
            "orientations": {
              "stand": "即使進化失敗，也能再進行一個回合。",
              "upside": "進化失敗（結束回合）",
              "faceup": "進化失敗（結束回合）",
              "facedown": "進化失敗（結束回合）",
              "left": "進化失敗（結束回合）",
              "right": "進化失敗（結束回合）"
            },
            "alwaysEffect": "同時擲進化骰子和角色骰子。擲出進化符號就能進化，HP 增加 30。"
          }
        ]
      },
      {
        "stage": 2,
        "id": "venusaur",
        "code": "ESC01-003",
        "name": "妙蛙花",
        "image": "/images/pokemon/venusaur.webp",
        "maxHp": 180,
        "diceCount": 5,
        "moves": [
          {
            "code": "ESW01-009",
            "name": "能量吸取",
            "type": "grass",
            "cost": [
              "grass",
              "grass",
              "grass",
              "grass",
              "grass"
            ],
            "damage": 30,
            "effect": "heal",
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "對手下一回合，能量骰子數量 -2",
            "orientations": {
              "stand": "對手下一回合，能量骰子數量 -2",
              "upside": "僅基礎傷害",
              "faceup": "對手下一回合，能量骰子數量 -2",
              "facedown": "僅基礎傷害",
              "left": "對手下一回合，能量骰子數量 -2",
              "right": "對手下一回合，能量骰子數量 -2"
            }
          },
          {
            "code": "ESW01-010",
            "name": "光合作用",
            "type": "grass",
            "cost": [
              "grass",
              "grass",
              "grass",
              "grass",
              "grass"
            ],
            "damage": 0,
            "effect": "heal",
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "回復 20 HP / 再回復 40 HP",
            "orientations": {
              "stand": "再回復 40 HP",
              "upside": "僅基礎傷害",
              "faceup": "僅基礎傷害",
              "facedown": "再回復 40 HP",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "回復 20 HP"
          },
          {
            "code": "ESW01-011",
            "name": "飛葉風暴",
            "type": "grass",
            "cost": [
              "grass",
              "grass",
              "grass",
              "grass",
              "grass",
              "grass"
            ],
            "damage": 50,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "傷害 +50",
            "orientations": {
              "stand": "傷害 +50",
              "upside": "僅基礎傷害",
              "faceup": "傷害 +50",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW01-012",
            "name": "花瓣龍捲",
            "type": "grass",
            "cost": [
              "normal",
              "normal",
              "normal",
              "normal",
              "normal",
              "normal",
              "normal"
            ],
            "damage": 40,
            "effect": "heal",
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "每有 1 個草能量，回復 10 HP",
            "orientations": {
              "stand": "每有 1 個草能量，回復 10 HP",
              "upside": "僅基礎傷害",
              "faceup": "每有 1 個草能量，回復 10 HP",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW01-013",
            "name": "毒鞭",
            "type": "dark",
            "cost": [
              "dark",
              "normal",
              "normal",
              "normal",
              "normal",
              "normal"
            ],
            "damage": 40,
            "effect": "disrupt",
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "封鎖對手的 1 個招式",
            "orientations": {
              "stand": "封鎖對手的 1 個招式",
              "upside": "僅基礎傷害",
              "faceup": "封鎖對手的 1 個招式",
              "facedown": "僅基礎傷害",
              "left": "封鎖對手的 1 個招式",
              "right": "封鎖對手的 1 個招式"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "charmander",
    "code": "STC02-001",
    "series": "starter",
    "name": {
      "zh-TW": "小火龍",
      "en": "Charmander",
      "ja": "小火龍"
    },
    "image": "/images/pokemon/charmander.webp",
    "type": "fire",
    "weakness": "water",
    "hp": 120,
    "accent": "#d9623b",
    "moves": [
      {
        "code": "STW02-001",
        "name": "火花",
        "type": "fire",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW02-002",
        "name": "升溫",
        "type": "fire",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +2",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +2",
          "upside": "僅基礎傷害",
          "faceup": "你下一回合，能量骰子數量 +2",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW02-003",
        "name": "噴射火焰",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 40,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "傷害 +20",
          "facedown": "你下一回合，能量骰子數量 -1",
          "left": "你下一回合，能量骰子數量 -1",
          "right": "你下一回合，能量骰子數量 -1"
        }
      },
      {
        "code": "STW02-004",
        "name": "火焰牙",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "傷害 +30",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW02-005",
        "name": "烈焰風暴",
        "type": "fire",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "每有 1 個火能量，傷害 +10",
        "orientations": {
          "stand": "每有 1 個火能量，傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "每有 1 個火能量，傷害 +10",
          "right": "每有 1 個火能量，傷害 +10"
        }
      },
      {
        "code": "STW02-006",
        "name": "雷電拳",
        "type": "electric",
        "cost": [
          "electric",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "STW02-007",
        "name": "金屬爪",
        "type": "steel",
        "cost": [
          "steel",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "PRW01-2-08",
        "name": "火焰增幅",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +2 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +2",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW02-001",
        "name": "燃燒",
        "type": "fire",
        "cost": [
          "fire"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW02-002",
        "name": "火焰之爪",
        "type": "fire",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW02-003",
        "name": "熱力撞擊",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +40 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +40",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW02-004",
        "name": "進化！",
        "type": "fire",
        "cost": [],
        "damage": 0,
        "effect": "evolve",
        "isEvolutionCard": true,
        "isEvolutionSetMove": true,
        "note": "同時擲進化骰與角色骰，擲出進化符號即進化（HP+30、能量骰+1） / 即使進化失敗，也能再進行一個回合。",
        "orientations": {
          "stand": "即使進化失敗，也能再進行一個回合。",
          "upside": "進化失敗（結束回合）",
          "faceup": "進化失敗（結束回合）",
          "facedown": "進化失敗（結束回合）",
          "left": "進化失敗（結束回合）",
          "right": "進化失敗（結束回合）"
        },
        "alwaysEffect": "同時擲進化骰子和角色骰子。擲出進化符號就能進化，HP 增加 30。"
      }
    ],
    "canEvolve": true,
    "evolvedName": "噴火龍",
    "evolvedMoves": [
      {
        "code": "ESW02-009",
        "name": "火焰加速",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "你下一回合，能量骰子數量 +2",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +2",
          "upside": "僅基礎傷害",
          "faceup": "你下一回合，能量骰子數量 +2",
          "facedown": "你下一回合，能量骰子數量 +2",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW02-010",
        "name": "火焰之翼",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +40 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +40",
          "right": "傷害 +40"
        }
      },
      {
        "code": "ESW02-011",
        "name": "烈焰風暴",
        "type": "fire",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "每有 1 個火能量，傷害 +10",
        "orientations": {
          "stand": "每有 1 個火能量，傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "每有 1 個火能量，傷害 +10",
          "right": "每有 1 個火能量，傷害 +10"
        }
      },
      {
        "code": "ESW02-012",
        "name": "爆炸烈焰",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire",
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 100,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +100",
        "orientations": {
          "stand": "傷害 +100",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +100",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW02-013",
        "name": "雷電拳",
        "type": "electric",
        "cost": [
          "electric",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      }
    ],
    "evolutionLine": [
      {
        "stage": 1,
        "id": "charmeleon",
        "code": "ESC02-002",
        "name": "火恐龍",
        "image": "/images/pokemon/charmeleon.webp",
        "maxHp": 150,
        "diceCount": 4,
        "moves": [
          {
            "code": "ESW02-005",
            "name": "持續噴火",
            "type": "fire",
            "cost": [
              "fire",
              "fire",
              "fire"
            ],
            "damage": 20,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "傷害 +40",
            "orientations": {
              "stand": "傷害 +40",
              "upside": "僅基礎傷害",
              "faceup": "傷害 +40",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW02-006",
            "name": "灼熱煙幕",
            "type": "fire",
            "cost": [
              "fire",
              "fire",
              "fire",
              "fire"
            ],
            "damage": 30,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "對手下一回合，角色骰子擲出【倒立】【趴臥】時，該招式失敗",
            "orientations": {
              "stand": "對手下一回合，角色骰子擲出【倒立】【趴臥】時，該招式失敗",
              "upside": "僅基礎傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "對手下一回合，角色骰子擲出【倒立】【趴臥】時，該招式失敗",
              "right": "對手下一回合，角色骰子擲出【倒立】【趴臥】時，該招式失敗"
            }
          },
          {
            "code": "ESW02-007",
            "name": "火焰尾",
            "type": "fire",
            "cost": [
              "fire",
              "fire",
              "fire",
              "fire",
              "fire"
            ],
            "damage": 50,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "傷害 +30 / 招式失敗",
            "orientations": {
              "stand": "傷害 +30",
              "upside": "招式失敗",
              "faceup": "傷害 +30",
              "facedown": "招式失敗",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW02-008",
            "name": "進化！",
            "type": "fire",
            "cost": [],
            "damage": 0,
            "effect": "evolve",
            "isEvolutionCard": true,
            "isEvolutionSetMove": true,
            "note": "同時擲進化骰與角色骰，擲出進化符號即進化（HP+30、能量骰+1） / 即使進化失敗，也能再進行一個回合。",
            "orientations": {
              "stand": "即使進化失敗，也能再進行一個回合。",
              "upside": "進化失敗（結束回合）",
              "faceup": "進化失敗（結束回合）",
              "facedown": "進化失敗（結束回合）",
              "left": "進化失敗（結束回合）",
              "right": "進化失敗（結束回合）"
            },
            "alwaysEffect": "同時擲進化骰子和角色骰子。擲出進化符號就能進化，HP 增加 30。"
          }
        ]
      },
      {
        "stage": 2,
        "id": "charizard",
        "code": "ESC02-003",
        "name": "噴火龍",
        "image": "/images/pokemon/charizard.webp",
        "maxHp": 180,
        "diceCount": 5,
        "moves": [
          {
            "code": "ESW02-009",
            "name": "火焰加速",
            "type": "fire",
            "cost": [
              "fire",
              "fire",
              "fire",
              "fire"
            ],
            "damage": 20,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "你下一回合，能量骰子數量 +2",
            "orientations": {
              "stand": "你下一回合，能量骰子數量 +2",
              "upside": "僅基礎傷害",
              "faceup": "你下一回合，能量骰子數量 +2",
              "facedown": "你下一回合，能量骰子數量 +2",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW02-010",
            "name": "火焰之翼",
            "type": "fire",
            "cost": [
              "fire",
              "fire",
              "fire",
              "fire",
              "fire"
            ],
            "damage": 40,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "傷害 +40 / 自己受到 30 傷害",
            "orientations": {
              "stand": "傷害 +40",
              "upside": "自己受到 30 傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "傷害 +40",
              "right": "傷害 +40"
            }
          },
          {
            "code": "ESW02-011",
            "name": "烈焰風暴",
            "type": "fire",
            "cost": [
              "normal",
              "normal",
              "normal",
              "normal",
              "normal",
              "normal",
              "normal"
            ],
            "damage": 30,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "每有 1 個火能量，傷害 +10",
            "orientations": {
              "stand": "每有 1 個火能量，傷害 +10",
              "upside": "僅基礎傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "每有 1 個火能量，傷害 +10",
              "right": "每有 1 個火能量，傷害 +10"
            }
          },
          {
            "code": "ESW02-012",
            "name": "爆炸烈焰",
            "type": "fire",
            "cost": [
              "fire",
              "fire",
              "fire",
              "fire",
              "fire",
              "fire",
              "fire",
              "fire"
            ],
            "damage": 100,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "傷害 +100",
            "orientations": {
              "stand": "傷害 +100",
              "upside": "僅基礎傷害",
              "faceup": "傷害 +100",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW02-013",
            "name": "雷電拳",
            "type": "electric",
            "cost": [
              "electric",
              "normal",
              "normal",
              "normal",
              "normal",
              "normal"
            ],
            "damage": 40,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "傷害 +30",
            "orientations": {
              "stand": "傷害 +30",
              "upside": "僅基礎傷害",
              "faceup": "傷害 +30",
              "facedown": "僅基礎傷害",
              "left": "傷害 +30",
              "right": "傷害 +30"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "squirtle",
    "code": "STC03-001",
    "series": "starter",
    "name": {
      "zh-TW": "傑尼龜",
      "en": "Squirtle",
      "ja": "傑尼龜"
    },
    "image": "/images/pokemon/squirtle.webp",
    "type": "water",
    "weakness": "electric",
    "hp": 120,
    "accent": "#3d89a6",
    "moves": [
      {
        "code": "STW03-001",
        "name": "水槍",
        "type": "water",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW03-002",
        "name": "縮入殼中",
        "type": "water",
        "cost": [
          "water"
        ],
        "damage": 0,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -20 / 回復 30 HP",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "回復 30 HP",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -20"
      },
      {
        "code": "STW03-003",
        "name": "水之波動",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "STW03-004",
        "name": "硬殼攻擊",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -20",
        "orientations": {
          "stand": "受到的傷害 -20",
          "upside": "僅基礎傷害",
          "faceup": "受到的傷害 -20",
          "facedown": "受到的傷害 -20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW03-005",
        "name": "泡沫光線",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "對手下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW03-006",
        "name": "水流怒濤",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "HP 在 40 以下時，傷害 +60",
        "orientations": {
          "stand": "HP 在 40 以下時，傷害 +60",
          "upside": "僅基礎傷害",
          "faceup": "HP 在 40 以下時，傷害 +60",
          "facedown": "HP 在 40 以下時，傷害 +60",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW03-007",
        "name": "潑泥",
        "type": "fighting",
        "cost": [
          "fighting",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "PRW01-3-08",
        "name": "堅硬龜殼",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -50",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "受到的傷害 -50",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW03-001",
        "name": "潑水",
        "type": "water",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "傷害 +10",
          "left": "傷害 +10",
          "right": "傷害 +10"
        }
      },
      {
        "code": "ESW03-002",
        "name": "硬殼撞擊",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 20,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "受到的傷害 -10",
        "orientations": {
          "stand": "受到的傷害 -10",
          "upside": "受到的傷害 -10",
          "faceup": "僅基礎傷害",
          "facedown": "受到的傷害 -10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW03-003",
        "name": "迴轉攻擊",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "傷害 +20",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "ESW03-004",
        "name": "進化！",
        "type": "water",
        "cost": [],
        "damage": 0,
        "effect": "evolve",
        "isEvolutionCard": true,
        "isEvolutionSetMove": true,
        "note": "同時擲進化骰與角色骰，擲出進化符號即進化（HP+30、能量骰+1） / 即使進化失敗，也能再進行一個回合。",
        "orientations": {
          "stand": "即使進化失敗，也能再進行一個回合。",
          "upside": "進化失敗（結束回合）",
          "faceup": "進化失敗（結束回合）",
          "facedown": "進化失敗（結束回合）",
          "left": "進化失敗（結束回合）",
          "right": "進化失敗（結束回合）"
        },
        "alwaysEffect": "同時擲進化骰子和角色骰子。擲出進化符號就能進化，HP 增加 30。"
      }
    ],
    "canEvolve": true,
    "evolvedName": "水箭龜",
    "evolvedMoves": [
      {
        "code": "ESW03-009",
        "name": "硬殼衝擊",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "受到的傷害 -30",
        "orientations": {
          "stand": "受到的傷害 -30",
          "upside": "僅基礎傷害",
          "faceup": "受到的傷害 -30",
          "facedown": "僅基礎傷害",
          "left": "受到的傷害 -30",
          "right": "受到的傷害 -30"
        }
      },
      {
        "code": "ESW03-010",
        "name": "雙重發射",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "角色骰子每成功一次，傷害 +50",
        "orientations": {
          "stand": "角色骰子每成功一次，傷害 +50",
          "upside": "僅基礎傷害",
          "faceup": "角色骰子每成功一次，傷害 +50",
          "facedown": "角色骰子每成功一次，傷害 +50",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW03-011",
        "name": "水流怒濤",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "HP 在 50 以下時，傷害 +80",
        "orientations": {
          "stand": "HP 在 50 以下時，傷害 +80",
          "upside": "僅基礎傷害",
          "faceup": "HP 在 50 以下時，傷害 +80",
          "facedown": "HP 在 50 以下時，傷害 +80",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW03-012",
        "name": "激流護盾",
        "type": "water",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "每有 1 個水能量，受到的傷害 -10",
        "orientations": {
          "stand": "每有 1 個水能量，受到的傷害 -10",
          "upside": "僅基礎傷害",
          "faceup": "每有 1 個水能量，受到的傷害 -10",
          "facedown": "每有 1 個水能量，受到的傷害 -10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW03-013",
        "name": "真氣彈",
        "type": "fighting",
        "cost": [
          "fighting",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 80,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +20 / 招式失敗",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "招式失敗",
          "faceup": "傷害 +20",
          "facedown": "招式失敗",
          "left": "招式失敗",
          "right": "招式失敗"
        }
      }
    ],
    "evolutionLine": [
      {
        "stage": 1,
        "id": "wartortle",
        "code": "ESC03-002",
        "name": "卡咪龜",
        "image": "/images/pokemon/wartortle.webp",
        "maxHp": 150,
        "diceCount": 4,
        "moves": [
          {
            "code": "ESW03-005",
            "name": "浪花飛濺",
            "type": "water",
            "cost": [
              "water",
              "water",
              "water"
            ],
            "damage": 20,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "傷害 +30",
            "orientations": {
              "stand": "傷害 +30",
              "upside": "僅基礎傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "傷害 +30",
              "right": "傷害 +30"
            }
          },
          {
            "code": "ESW03-006",
            "name": "硬殼重壓",
            "type": "water",
            "cost": [
              "water",
              "water",
              "water",
              "water"
            ],
            "damage": 30,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "受到的傷害 -30",
            "orientations": {
              "stand": "受到的傷害 -30",
              "upside": "僅基礎傷害",
              "faceup": "受到的傷害 -30",
              "facedown": "受到的傷害 -30",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW03-007",
            "name": "水流尾",
            "type": "water",
            "cost": [
              "water",
              "water",
              "water",
              "water",
              "water"
            ],
            "damage": 40,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "傷害 +30",
            "orientations": {
              "stand": "傷害 +30",
              "upside": "僅基礎傷害",
              "faceup": "僅基礎傷害",
              "facedown": "傷害 +30",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW03-008",
            "name": "進化！",
            "type": "water",
            "cost": [],
            "damage": 0,
            "effect": "evolve",
            "isEvolutionCard": true,
            "isEvolutionSetMove": true,
            "note": "同時擲進化骰與角色骰，擲出進化符號即進化（HP+30、能量骰+1） / 即使進化失敗，也能再進行一個回合。",
            "orientations": {
              "stand": "即使進化失敗，也能再進行一個回合。",
              "upside": "進化失敗（結束回合）",
              "faceup": "進化失敗（結束回合）",
              "facedown": "進化失敗（結束回合）",
              "left": "進化失敗（結束回合）",
              "right": "進化失敗（結束回合）"
            },
            "alwaysEffect": "同時擲進化骰子和角色骰子。擲出進化符號就能進化，HP 增加 30。"
          }
        ]
      },
      {
        "stage": 2,
        "id": "blastoise",
        "code": "ESC03-003",
        "name": "水箭龜",
        "image": "/images/pokemon/blastoise.webp",
        "maxHp": 180,
        "diceCount": 5,
        "moves": [
          {
            "code": "ESW03-009",
            "name": "硬殼衝擊",
            "type": "water",
            "cost": [
              "water",
              "water",
              "water",
              "water"
            ],
            "damage": 30,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "受到的傷害 -30",
            "orientations": {
              "stand": "受到的傷害 -30",
              "upside": "僅基礎傷害",
              "faceup": "受到的傷害 -30",
              "facedown": "僅基礎傷害",
              "left": "受到的傷害 -30",
              "right": "受到的傷害 -30"
            }
          },
          {
            "code": "ESW03-010",
            "name": "雙重發射",
            "type": "water",
            "cost": [
              "water",
              "water",
              "water",
              "water",
              "water"
            ],
            "damage": 0,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "擲角色骰子 2 次 / 角色骰子每成功一次，傷害 +50",
            "orientations": {
              "stand": "角色骰子每成功一次，傷害 +50",
              "upside": "僅基礎傷害",
              "faceup": "角色骰子每成功一次，傷害 +50",
              "facedown": "角色骰子每成功一次，傷害 +50",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "擲角色骰子 2 次"
          },
          {
            "code": "ESW03-011",
            "name": "水流怒濤",
            "type": "water",
            "cost": [
              "water",
              "water",
              "water",
              "water",
              "water",
              "water"
            ],
            "damage": 40,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "HP 在 50 以下時，傷害 +80",
            "orientations": {
              "stand": "HP 在 50 以下時，傷害 +80",
              "upside": "僅基礎傷害",
              "faceup": "HP 在 50 以下時，傷害 +80",
              "facedown": "HP 在 50 以下時，傷害 +80",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW03-012",
            "name": "激流護盾",
            "type": "water",
            "cost": [
              "normal",
              "normal",
              "normal",
              "normal",
              "normal",
              "normal",
              "normal"
            ],
            "damage": 40,
            "effect": "disrupt",
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "每有 1 個水能量，受到的傷害 -10",
            "orientations": {
              "stand": "每有 1 個水能量，受到的傷害 -10",
              "upside": "僅基礎傷害",
              "faceup": "每有 1 個水能量，受到的傷害 -10",
              "facedown": "每有 1 個水能量，受到的傷害 -10",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "ESW03-013",
            "name": "真氣彈",
            "type": "fighting",
            "cost": [
              "fighting",
              "normal",
              "normal",
              "normal",
              "normal",
              "normal"
            ],
            "damage": 80,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": true,
            "note": "傷害 +20 / 招式失敗",
            "orientations": {
              "stand": "傷害 +20",
              "upside": "招式失敗",
              "faceup": "傷害 +20",
              "facedown": "招式失敗",
              "left": "招式失敗",
              "right": "招式失敗"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "pikachu",
    "code": "STC04-001",
    "series": "starter",
    "name": {
      "zh-TW": "皮卡丘",
      "en": "Pikachu",
      "ja": "皮卡丘"
    },
    "image": "/images/pokemon/pikachu.webp",
    "type": "electric",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#c79a0a",
    "moves": [
      {
        "code": "STW04-001",
        "name": "咬",
        "type": "electric",
        "cost": [
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW04-002",
        "name": "電擊",
        "type": "electric",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 +20",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "STW04-003",
        "name": "電擊連打",
        "type": "electric",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "無視弱點 / 成功的話，再使用一次",
        "orientations": {
          "stand": "成功的話，再使用一次",
          "upside": "僅基礎傷害",
          "faceup": "成功的話，再使用一次",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "無視弱點"
      },
      {
        "code": "STW04-004",
        "name": "十萬伏特",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "你下一回合，能量骰子數量 -2",
          "facedown": "你下一回合，能量骰子數量 -2",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "STW04-005",
        "name": "打雷",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +60",
        "orientations": {
          "stand": "傷害 +60",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW04-006",
        "name": "伏特攻擊",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric",
          "electric"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 30 傷害 / 傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +40",
          "facedown": "傷害 +40",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己受到 30 傷害"
      },
      {
        "code": "STW04-007",
        "name": "鐵尾",
        "type": "steel",
        "cost": [
          "steel"
        ],
        "damage": 20,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -10",
        "orientations": {
          "stand": "受到的傷害 -10",
          "upside": "僅基礎傷害",
          "faceup": "受到的傷害 -10",
          "facedown": "受到的傷害 -10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "PRW01-008",
        "name": "暴擊伏特",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric",
          "electric"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +60",
        "orientations": {
          "stand": "傷害 +60",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "eevee",
    "code": "STC05-001",
    "series": "starter",
    "name": {
      "zh-TW": "伊布",
      "en": "Eevee",
      "ja": "伊布"
    },
    "image": "/images/pokemon/eevee.webp",
    "type": "normal",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#91876b",
    "moves": [
      {
        "code": "STW05-001",
        "name": "擺尾拍擊",
        "type": "normal",
        "cost": [
          "flying"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +10",
          "right": "傷害 +10"
        }
      },
      {
        "code": "STW05-002",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "flying",
          "flying"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "STW05-003",
        "name": "猛撞",
        "type": "normal",
        "cost": [
          "flying",
          "flying"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW05-004",
        "name": "亂蹦亂跳",
        "type": "normal",
        "cost": [
          "flying",
          "flying",
          "flying"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "造成 70 傷害 / 造成 20 傷害 / 造成 40 傷害",
        "orientations": {
          "stand": "造成 70 傷害",
          "upside": "造成 20 傷害",
          "faceup": "造成 40 傷害",
          "facedown": "造成 40 傷害",
          "left": "造成 20 傷害",
          "right": "造成 20 傷害"
        }
      },
      {
        "code": "STW05-005",
        "name": "全力衝刺",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +40",
          "facedown": "傷害 +40",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW05-006",
        "name": "撒嬌",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 20,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -2",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -2",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，能量骰子數量 -2",
          "right": "對手下一回合，能量骰子數量 -2"
        }
      },
      {
        "code": "STW05-007",
        "name": "咬住",
        "type": "dark",
        "cost": [
          "dark",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "PRW02-008",
        "name": "躺下",
        "type": "normal",
        "cost": [
          "flying",
          "flying"
        ],
        "damage": 0,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 10 HP / 再回復 20 HP",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "僅基礎傷害",
          "faceup": "再回復 20 HP",
          "facedown": "再回復 20 HP",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 10 HP"
      }
    ]
  },
  {
    "id": "mew",
    "code": "STC06-001",
    "series": "starter",
    "name": {
      "zh-TW": "夢幻",
      "en": "Mew",
      "ja": "夢幻"
    },
    "image": "/images/pokemon/mew.webp",
    "type": "psychic",
    "weakness": "dark",
    "hp": 120,
    "accent": "#9b4db8",
    "moves": [
      {
        "code": "STW06-001",
        "name": "念力",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "STW06-002",
        "name": "幻象光線",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "傷害 +30",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW06-003",
        "name": "屏障",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": "shield",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -20 / 受到的傷害 -30",
        "orientations": {
          "stand": "受到的傷害 -30",
          "upside": "僅基礎傷害",
          "faceup": "受到的傷害 -30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -20"
      },
      {
        "code": "STW06-004",
        "name": "記憶跳接",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封鎖對手的 1 個招式",
        "orientations": {
          "stand": "封鎖對手的 1 個招式",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "封鎖對手的 1 個招式",
          "right": "封鎖對手的 1 個招式"
        }
      },
      {
        "code": "STW06-005",
        "name": "精神射擊",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 +20",
          "faceup": "傷害 +20",
          "facedown": "傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW06-006",
        "name": "精神強念",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手擲 3 顆能量骰子，擲出最多的那種能量每有 1 個，傷害 +10",
        "orientations": {
          "stand": "對手擲 3 顆能量骰子，擲出最多的那種能量每有 1 個，傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "對手擲 3 顆能量骰子，擲出最多的那種能量每有 1 個，傷害 +10",
          "facedown": "對手擲 3 顆能量骰子，擲出最多的那種能量每有 1 個，傷害 +10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW06-007",
        "name": "反射屏障",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": "shield",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "造成與對手上一個招式相同的傷害 / 傷害 ×2",
        "orientations": {
          "stand": "傷害 ×2",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 ×2",
          "right": "傷害 ×2"
        },
        "alwaysEffect": "造成與對手上一個招式相同的傷害"
      },
      {
        "code": "PRW03-1-08",
        "name": "奇蹟光束",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +50",
        "orientations": {
          "stand": "傷害 +50",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "gengar",
    "code": "STC07-001",
    "series": "starter",
    "name": {
      "zh-TW": "耿鬼",
      "en": "Gengar",
      "ja": "耿鬼"
    },
    "image": "/images/pokemon/gengar.webp",
    "type": "dark",
    "weakness": "psychic",
    "hp": 120,
    "accent": "#5d5278",
    "moves": [
      {
        "code": "STW07-001",
        "name": "瓦斯包圍",
        "type": "dark",
        "cost": [
          "dark"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +10",
          "right": "傷害 +10"
        }
      },
      {
        "code": "STW07-002",
        "name": "陰森射擊",
        "type": "dark",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW07-003",
        "name": "倒豎蔥",
        "type": "dark",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "把對手的角色骰子擺成【倒立】",
        "orientations": {
          "stand": "把對手的角色骰子擺成【倒立】",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "把對手的角色骰子擺成【倒立】",
          "right": "把對手的角色骰子擺成【倒立】"
        }
      },
      {
        "code": "STW07-004",
        "name": "影子束縛",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手不能擲角色骰子",
        "orientations": {
          "stand": "對手不能擲角色骰子",
          "upside": "僅基礎傷害",
          "faceup": "對手不能擲角色骰子",
          "facedown": "僅基礎傷害",
          "left": "對手不能擲角色骰子",
          "right": "對手不能擲角色骰子"
        }
      },
      {
        "code": "STW07-005",
        "name": "污泥炸彈",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "STW07-006",
        "name": "幽靈戲法",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark",
          "dark"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手擲角色骰子 3 次，每擲出一次【倒立】【趴臥】，傷害 +40",
        "orientations": {
          "stand": "對手擲角色骰子 3 次，每擲出一次【倒立】【趴臥】，傷害 +40",
          "upside": "對手擲角色骰子 3 次，每擲出一次【倒立】【趴臥】，傷害 +40",
          "faceup": "對手擲角色骰子 3 次，每擲出一次【倒立】【趴臥】，傷害 +40",
          "facedown": "對手擲角色骰子 3 次，每擲出一次【倒立】【趴臥】，傷害 +40",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW07-007",
        "name": "精神波",
        "type": "psychic",
        "cost": [
          "psychic",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "PRW02-1-08",
        "name": "暗夜封鎖",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark",
          "dark"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -2",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "metagross",
    "code": "STC08-001",
    "series": "starter",
    "name": {
      "zh-TW": "巨金怪",
      "en": "Metagross",
      "ja": "巨金怪"
    },
    "image": "/images/pokemon/metagross.webp",
    "type": "steel",
    "weakness": "fire",
    "hp": 120,
    "accent": "#59636e",
    "moves": [
      {
        "code": "STW08-001",
        "name": "光束",
        "type": "steel",
        "cost": [
          "steel"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW08-002",
        "name": "四則運算",
        "type": "steel",
        "cost": [
          "steel",
          "steel"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一次擲骰固定為這次的方向",
        "orientations": {
          "stand": "你下一次擲骰固定為這次的方向",
          "upside": "僅基礎傷害",
          "faceup": "你下一次擲骰固定為這次的方向",
          "facedown": "僅基礎傷害",
          "left": "你下一次擲骰固定為這次的方向",
          "right": "你下一次擲骰固定為這次的方向"
        }
      },
      {
        "code": "STW08-003",
        "name": "廣域壓制",
        "type": "steel",
        "cost": [
          "steel",
          "steel"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "STW08-004",
        "name": "直擊印章",
        "type": "steel",
        "cost": [
          "steel",
          "steel",
          "steel"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW08-005",
        "name": "彗星拳",
        "type": "steel",
        "cost": [
          "steel",
          "steel",
          "steel"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +40",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW08-006",
        "name": "重磅衝撞",
        "type": "steel",
        "cost": [
          "steel",
          "steel",
          "steel",
          "steel"
        ],
        "damage": 40,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "你下一回合，能量骰子數量 -2",
          "facedown": "你下一回合，能量骰子數量 -2",
          "left": "傷害 +40",
          "right": "傷害 +40"
        }
      },
      {
        "code": "STW08-007",
        "name": "大爆炸",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 100,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 120 傷害 / 不會因這個招式受到傷害",
        "orientations": {
          "stand": "不會因這個招式受到傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己受到 120 傷害"
      },
      {
        "code": "PRW02-2-08",
        "name": "鋼鐵之爪",
        "type": "steel",
        "cost": [
          "steel"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "lucario",
    "code": "STC09-001",
    "series": "starter",
    "name": {
      "zh-TW": "路卡利歐",
      "en": "Lucario",
      "ja": "路卡利歐"
    },
    "image": "/images/pokemon/lucario.webp",
    "type": "fighting",
    "weakness": "fire",
    "hp": 120,
    "accent": "#b84949",
    "moves": [
      {
        "code": "STW09-001",
        "name": "踢",
        "type": "fighting",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "傷害 +10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW09-002",
        "name": "發勁",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW09-003",
        "name": "波動關節",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "HP 在 80 以下時，傷害 +30",
        "orientations": {
          "stand": "HP 在 80 以下時，傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "HP 在 80 以下時，傷害 +30",
          "facedown": "HP 在 80 以下時，傷害 +30",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW09-004",
        "name": "迴旋踢",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "STW09-005",
        "name": "氣場突刺",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "HP 在 80 以下時，受到的傷害 -20",
        "orientations": {
          "stand": "HP 在 80 以下時，受到的傷害 -20",
          "upside": "僅基礎傷害",
          "faceup": "HP 在 80 以下時，受到的傷害 -20",
          "facedown": "僅基礎傷害",
          "left": "HP 在 80 以下時，受到的傷害 -20",
          "right": "HP 在 80 以下時，受到的傷害 -20"
        }
      },
      {
        "code": "STW09-006",
        "name": "波導彈",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "HP 在 40 以下時，傷害 +50",
        "orientations": {
          "stand": "HP 在 40 以下時，傷害 +50",
          "upside": "僅基礎傷害",
          "faceup": "HP 在 40 以下時，傷害 +50",
          "facedown": "HP 在 40 以下時，傷害 +50",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW09-007",
        "name": "金屬爪",
        "type": "steel",
        "cost": [
          "steel",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "PRW02-3-08",
        "name": "真空波",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +50",
        "orientations": {
          "stand": "傷害 +50",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "altaria",
    "code": "STC10-001",
    "series": "starter",
    "name": {
      "zh-TW": "七夕青鳥",
      "en": "Altaria",
      "ja": "七夕青鳥"
    },
    "image": "/images/pokemon/altaria.webp",
    "type": "flying",
    "weakness": "water",
    "hp": 120,
    "accent": "#3e84c2",
    "moves": [
      {
        "code": "STW10-001",
        "name": "啄",
        "type": "flying",
        "cost": [
          "flying"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW10-002",
        "name": "輕飄飄飛行",
        "type": "flying",
        "cost": [
          "flying",
          "flying"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，角色骰子擲出【橫躺（左）】【橫躺（右）】的招式不會對你造成傷害",
        "orientations": {
          "stand": "對手下一回合，角色骰子擲出【橫躺（左）】【橫躺（右）】的招式不會對你造成傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，角色骰子擲出【橫躺（左）】【橫躺（右）】的招式不會對你造成傷害",
          "right": "對手下一回合，角色骰子擲出【橫躺（左）】【橫躺（右）】的招式不會對你造成傷害"
        }
      },
      {
        "code": "STW10-003",
        "name": "羽息",
        "type": "flying",
        "cost": [
          "flying",
          "flying"
        ],
        "damage": 0,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 20 HP / 再回復 20 HP",
        "orientations": {
          "stand": "再回復 20 HP",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "再回復 20 HP",
          "right": "再回復 20 HP"
        },
        "alwaysEffect": "回復 20 HP"
      },
      {
        "code": "STW10-004",
        "name": "燕返",
        "type": "flying",
        "cost": [
          "flying",
          "flying",
          "flying"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW10-005",
        "name": "飛翔",
        "type": "flying",
        "cost": [
          "flying",
          "flying",
          "flying"
        ],
        "damage": 40,
        "effect": "invincible",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，你不會受到傷害 / 招式失敗",
        "orientations": {
          "stand": "對手下一回合，你不會受到傷害",
          "upside": "招式失敗",
          "faceup": "招式失敗",
          "facedown": "招式失敗",
          "left": "對手下一回合，你不會受到傷害",
          "right": "對手下一回合，你不會受到傷害"
        }
      },
      {
        "code": "STW10-006",
        "name": "神鳥猛擊",
        "type": "flying",
        "cost": [
          "flying",
          "flying",
          "flying",
          "flying"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +50 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "傷害 +50",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "傷害 +50",
          "facedown": "你下一回合，能量骰子數量 -2",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW10-007",
        "name": "月亮之力",
        "type": "psychic",
        "cost": [
          "psychic",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對龍屬性寶可夢，傷害 +40",
        "orientations": {
          "stand": "對龍屬性寶可夢，傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "對龍屬性寶可夢，傷害 +40",
          "right": "對龍屬性寶可夢，傷害 +40"
        }
      },
      {
        "code": "PRW03-2-08",
        "name": "催眠之歌",
        "type": "flying",
        "cost": [
          "flying",
          "flying",
          "flying"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗",
        "orientations": {
          "stand": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "dragonite",
    "code": "STC11-001",
    "series": "starter",
    "name": {
      "zh-TW": "快龍",
      "en": "Dragonite",
      "ja": "快龍"
    },
    "image": "/images/pokemon/dragonite.webp",
    "type": "dragon",
    "weakness": "dragon",
    "hp": 120,
    "accent": "#6f59b0",
    "moves": [
      {
        "code": "STW11-001",
        "name": "龍之波動",
        "type": "dragon",
        "cost": [
          "water",
          "electric"
        ],
        "damage": 20,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "傷害 +30",
          "facedown": "你下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW11-002",
        "name": "利爪劈擊",
        "type": "dragon",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "STW11-003",
        "name": "砸碎",
        "type": "dragon",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "傷害 +30",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW11-004",
        "name": "龍之爆破",
        "type": "dragon",
        "cost": [
          "water",
          "water",
          "water",
          "electric",
          "electric"
        ],
        "damage": 60,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +40",
          "facedown": "傷害 +40",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW11-005",
        "name": "鱗片壓制",
        "type": "water",
        "cost": [
          "water",
          "water",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -50",
        "orientations": {
          "stand": "受到的傷害 -50",
          "upside": "僅基礎傷害",
          "faceup": "受到的傷害 -50",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "STW11-006",
        "name": "颶風之尾",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 角色骰子每成功一次，傷害 +20",
        "orientations": {
          "stand": "角色骰子每成功一次，傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "角色骰子每成功一次，傷害 +20",
          "right": "角色骰子每成功一次，傷害 +20"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "STW11-007",
        "name": "神速",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "PRW03-3-08",
        "name": "暴風呼喚",
        "type": "dragon",
        "cost": [
          "water",
          "water",
          "electric",
          "electric"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +2",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +2",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "articuno",
    "code": "EBC01-003",
    "series": "explore",
    "name": {
      "zh-TW": "急凍鳥",
      "en": "Articuno",
      "ja": "急凍鳥"
    },
    "image": "/images/pokemon/articuno.webp",
    "type": "water",
    "weakness": "steel",
    "hp": 120,
    "accent": "#3d89a6",
    "moves": [
      {
        "code": "EBW01-021",
        "name": "冰之翼",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 10,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，能量骰子數量 -1",
          "right": "對手下一回合，能量骰子數量 -1"
        }
      },
      {
        "code": "EBW01-022",
        "name": "凍結之刃",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手不能擲角色骰子",
        "orientations": {
          "stand": "對手不能擲角色骰子",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "對手不能擲角色骰子",
          "right": "對手不能擲角色骰子"
        }
      },
      {
        "code": "EBW01-023",
        "name": "暴風雪風暴",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "EBW01-024",
        "name": "空氣利刃",
        "type": "flying",
        "cost": [
          "flying",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-025",
        "name": "羽息",
        "type": "flying",
        "cost": [
          "flying",
          "flying"
        ],
        "damage": 0,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 20 HP / 再回復 20 HP",
        "orientations": {
          "stand": "再回復 20 HP",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "再回復 20 HP",
          "right": "再回復 20 HP"
        },
        "alwaysEffect": "回復 20 HP"
      },
      {
        "code": "EBW01-026",
        "name": "冰凍俯衝",
        "type": "water",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-027",
        "name": "冰之射擊",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "EBW01-028",
        "name": "極寒吐息",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 20,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -2",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，能量骰子數量 -2",
          "right": "對手下一回合，能量骰子數量 -2"
        }
      },
      {
        "code": "EBW01-029",
        "name": "絕對零度",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 40,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -2。對手不能擲角色骰子",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -2。對手不能擲角色骰子",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -2。對手不能擲角色骰子",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-030",
        "name": "飛翔",
        "type": "flying",
        "cost": [
          "flying",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": "invincible",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，你不會受到傷害 / 招式失敗",
        "orientations": {
          "stand": "對手下一回合，你不會受到傷害",
          "upside": "招式失敗",
          "faceup": "招式失敗",
          "facedown": "招式失敗",
          "left": "對手下一回合，你不會受到傷害",
          "right": "對手下一回合，你不會受到傷害"
        }
      }
    ]
  },
  {
    "id": "zapdos",
    "code": "EBC01-004",
    "series": "explore",
    "name": {
      "zh-TW": "閃電鳥",
      "en": "Zapdos",
      "ja": "閃電鳥"
    },
    "image": "/images/pokemon/zapdos.webp",
    "type": "electric",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#c79a0a",
    "moves": [
      {
        "code": "EBW01-031",
        "name": "電磁閃光",
        "type": "electric",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-032",
        "name": "電擊",
        "type": "electric",
        "cost": [
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "傷害 +10",
          "right": "傷害 +10"
        }
      },
      {
        "code": "EBW01-033",
        "name": "伏特連擊",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric",
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 角色骰子每成功一次，傷害 +30",
        "orientations": {
          "stand": "角色骰子每成功一次，傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "角色骰子每成功一次，傷害 +30",
          "right": "角色骰子每成功一次，傷害 +30"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "EBW01-034",
        "name": "燕返",
        "type": "flying",
        "cost": [
          "flying"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-035",
        "name": "劈啪雷翼",
        "type": "flying",
        "cost": [
          "flying",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +40",
          "right": "傷害 +40"
        }
      },
      {
        "code": "EBW01-036",
        "name": "雙重打雷",
        "type": "electric",
        "cost": [
          "electric"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 角色骰子每成功一次，傷害 +20",
        "orientations": {
          "stand": "角色骰子每成功一次，傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "角色骰子每成功一次，傷害 +20",
          "facedown": "角色骰子每成功一次，傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "EBW01-037",
        "name": "電擊之箭",
        "type": "electric",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-038",
        "name": "放電",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-039",
        "name": "雷電鎖鏈",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric",
          "electric"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30。只要成功，就繼續擲角色骰子",
        "orientations": {
          "stand": "傷害 +30。只要成功，就繼續擲角色骰子",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30。只要成功，就繼續擲角色骰子",
          "facedown": "傷害 +30。只要成功，就繼續擲角色骰子",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-040",
        "name": "飛翔",
        "type": "flying",
        "cost": [
          "flying",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": "invincible",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，你不會受到傷害 / 招式失敗",
        "orientations": {
          "stand": "對手下一回合，你不會受到傷害",
          "upside": "招式失敗",
          "faceup": "招式失敗",
          "facedown": "招式失敗",
          "left": "對手下一回合，你不會受到傷害",
          "right": "對手下一回合，你不會受到傷害"
        }
      }
    ]
  },
  {
    "id": "moltres",
    "code": "EBC01-002",
    "series": "explore",
    "name": {
      "zh-TW": "火焰鳥",
      "en": "Moltres",
      "ja": "火焰鳥"
    },
    "image": "/images/pokemon/moltres.webp",
    "type": "fire",
    "weakness": "water",
    "hp": 120,
    "accent": "#d9623b",
    "moves": [
      {
        "code": "EBW01-011",
        "name": "火焰之翼",
        "type": "fire",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "自己受到 20 傷害",
          "right": "自己受到 20 傷害"
        }
      },
      {
        "code": "EBW01-012",
        "name": "熱風",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "EBW01-013",
        "name": "噴射火焰",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 40,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "傷害 +40",
          "facedown": "你下一回合，能量骰子數量 -2",
          "left": "你下一回合，能量骰子數量 -2",
          "right": "你下一回合，能量骰子數量 -2"
        }
      },
      {
        "code": "EBW01-014",
        "name": "閃焰衝鋒",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 自己受到 40 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 40 傷害",
          "faceup": "傷害 +40",
          "facedown": "傷害 +40",
          "left": "自己受到 40 傷害",
          "right": "自己受到 40 傷害"
        }
      },
      {
        "code": "EBW01-015",
        "name": "暴風",
        "type": "flying",
        "cost": [
          "flying",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +60",
        "orientations": {
          "stand": "傷害 +60",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-016",
        "name": "火焰漩渦",
        "type": "fire",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "傷害 +40",
          "facedown": "你下一回合，能量骰子數量 -2",
          "left": "你下一回合，能量骰子數量 -2",
          "right": "你下一回合，能量骰子數量 -2"
        }
      },
      {
        "code": "EBW01-017",
        "name": "高溫吐息",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 30 傷害",
          "faceup": "傷害 +40",
          "facedown": "自己受到 30 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-018",
        "name": "燃盡",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 80,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "招式失敗",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "招式失敗",
          "faceup": "招式失敗",
          "facedown": "招式失敗",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-019",
        "name": "翅膀連擊",
        "type": "flying",
        "cost": [
          "flying"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "傷害 +10",
          "right": "傷害 +10"
        }
      },
      {
        "code": "EBW01-020",
        "name": "飛翔",
        "type": "flying",
        "cost": [
          "flying",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": "invincible",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，你不會受到傷害 / 招式失敗",
        "orientations": {
          "stand": "對手下一回合，你不會受到傷害",
          "upside": "招式失敗",
          "faceup": "招式失敗",
          "facedown": "招式失敗",
          "left": "對手下一回合，你不會受到傷害",
          "right": "對手下一回合，你不會受到傷害"
        }
      }
    ]
  },
  {
    "id": "onix",
    "code": "EBC01-005",
    "series": "explore",
    "name": {
      "zh-TW": "大岩蛇",
      "en": "Onix",
      "ja": "大岩蛇"
    },
    "image": "/images/pokemon/onix.webp",
    "type": "fighting",
    "weakness": "grass",
    "hp": 120,
    "accent": "#b84949",
    "moves": [
      {
        "code": "EBW01-041",
        "name": "巨岩衝撞",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 10,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -10 / 受到的傷害 -20",
        "orientations": {
          "stand": "受到的傷害 -20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "受到的傷害 -20",
          "right": "受到的傷害 -20"
        },
        "alwaysEffect": "受到的傷害 -10"
      },
      {
        "code": "EBW01-042",
        "name": "落石",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-043",
        "name": "岩石壁",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -30",
        "orientations": {
          "stand": "受到的傷害 -30",
          "upside": "僅基礎傷害",
          "faceup": "受到的傷害 -30",
          "facedown": "僅基礎傷害",
          "left": "受到的傷害 -30",
          "right": "受到的傷害 -30"
        }
      },
      {
        "code": "EBW01-044",
        "name": "剛猛衝擊",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "EBW01-045",
        "name": "陀螺球",
        "type": "steel",
        "cost": [
          "steel",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手擲角色骰子，擲出【倒立】【趴臥】的話，傷害 +60",
        "orientations": {
          "stand": "對手擲角色骰子，擲出【倒立】【趴臥】的話，傷害 +60",
          "upside": "僅基礎傷害",
          "faceup": "對手擲角色骰子，擲出【倒立】【趴臥】的話，傷害 +60",
          "facedown": "僅基礎傷害",
          "left": "對手擲角色骰子，擲出【倒立】【趴臥】的話，傷害 +60",
          "right": "對手擲角色骰子，擲出【倒立】【趴臥】的話，傷害 +60"
        }
      },
      {
        "code": "EBW01-046",
        "name": "衝撞",
        "type": "fighting",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "傷害 +10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-047",
        "name": "岩崩",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "EBW01-048",
        "name": "狂野衝撞",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 20 傷害",
          "left": "自己受到 20 傷害",
          "right": "自己受到 20 傷害"
        }
      },
      {
        "code": "EBW01-049",
        "name": "岩石屏障",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 40,
        "effect": "shield",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -50",
        "orientations": {
          "stand": "受到的傷害 -50",
          "upside": "僅基礎傷害",
          "faceup": "受到的傷害 -50",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-050",
        "name": "鐵尾",
        "type": "steel",
        "cost": [
          "steel",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -10",
        "orientations": {
          "stand": "受到的傷害 -10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "受到的傷害 -10",
          "right": "受到的傷害 -10"
        }
      }
    ]
  },
  {
    "id": "pinsir",
    "code": "EBC01-001",
    "series": "explore",
    "name": {
      "zh-TW": "凱羅斯",
      "en": "Pinsir",
      "ja": "凱羅斯"
    },
    "image": "/images/pokemon/pinsir.webp",
    "type": "grass",
    "weakness": "flying",
    "hp": 120,
    "accent": "#4f9a65",
    "moves": [
      {
        "code": "EBW01-001",
        "name": "集中",
        "type": "grass",
        "cost": [
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +2",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +2",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "你下一回合，能量骰子數量 +2",
          "right": "你下一回合，能量骰子數量 +2"
        }
      },
      {
        "code": "EBW01-002",
        "name": "忍耐",
        "type": "grass",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -20",
        "orientations": {
          "stand": "受到的傷害 -20",
          "upside": "僅基礎傷害",
          "faceup": "受到的傷害 -20",
          "facedown": "受到的傷害 -20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -20"
      },
      {
        "code": "EBW01-003",
        "name": "角撞",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "EBW01-004",
        "name": "極落鉗",
        "type": "normal",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "造成 150 傷害",
        "orientations": {
          "stand": "造成 150 傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-005",
        "name": "劈瓦",
        "type": "fighting",
        "cost": [
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-006",
        "name": "蓄力鉗",
        "type": "grass",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-007",
        "name": "狂暴揮擊",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你上一回合能量骰子失敗的話，傷害 +40",
        "orientations": {
          "stand": "你上一回合能量骰子失敗的話，傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "你上一回合能量骰子失敗的話，傷害 +40",
          "right": "你上一回合能量骰子失敗的話，傷害 +40"
        }
      },
      {
        "code": "EBW01-008",
        "name": "突擊",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-009",
        "name": "必殺鉗",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +80",
        "orientations": {
          "stand": "傷害 +80",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-010",
        "name": "地獄翻滾",
        "type": "fighting",
        "cost": [
          "fighting",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 20 傷害 / 傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "傷害 +30",
          "faceup": "傷害 +30",
          "facedown": "傷害 +30",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己受到 20 傷害"
      }
    ]
  },
  {
    "id": "grimer",
    "code": "EBC01-006",
    "series": "explore",
    "name": {
      "zh-TW": "臭泥",
      "en": "Grimer",
      "ja": "臭泥"
    },
    "image": "/images/pokemon/grimer.webp",
    "type": "dark",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#5d5278",
    "moves": [
      {
        "code": "EBW01-051",
        "name": "毒瓦斯",
        "type": "dark",
        "cost": [
          "dark"
        ],
        "damage": 10,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，能量骰子數量 -1",
          "right": "對手下一回合，能量骰子數量 -1"
        }
      },
      {
        "code": "EBW01-052",
        "name": "污泥投擲",
        "type": "dark",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "EBW01-053",
        "name": "劇毒治癒",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 30,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你上一回合「毒瓦斯」成功的話，回復 30 HP",
        "orientations": {
          "stand": "你上一回合「毒瓦斯」成功的話，回復 30 HP",
          "upside": "僅基礎傷害",
          "faceup": "你上一回合「毒瓦斯」成功的話，回復 30 HP",
          "facedown": "僅基礎傷害",
          "left": "你上一回合「毒瓦斯」成功的話，回復 30 HP",
          "right": "你上一回合「毒瓦斯」成功的話，回復 30 HP"
        }
      },
      {
        "code": "EBW01-054",
        "name": "污泥包圍",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封鎖對手的 1 個招式",
        "orientations": {
          "stand": "封鎖對手的 1 個招式",
          "upside": "僅基礎傷害",
          "faceup": "封鎖對手的 1 個招式",
          "facedown": "封鎖對手的 1 個招式",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-055",
        "name": "毒液拳",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark",
          "dark"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-057",
        "name": "毒液滑行",
        "type": "dark",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手擲角色骰子，擲出【倒立】【趴臥】【橫躺（左）】【橫躺（右）】的話，傷害 +20",
        "orientations": {
          "stand": "對手擲角色骰子，擲出【倒立】【趴臥】【橫躺（左）】【橫躺（右）】的話，傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "對手擲角色骰子，擲出【倒立】【趴臥】【橫躺（左）】【橫躺（右）】的話，傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "對手擲角色骰子，擲出【倒立】【趴臥】【橫躺（左）】【橫躺（右）】的話，傷害 +20",
          "right": "對手擲角色骰子，擲出【倒立】【趴臥】【橫躺（左）】【橫躺（右）】的話，傷害 +20"
        }
      },
      {
        "code": "EBW01-058",
        "name": "劇毒炸彈",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你上一回合「毒瓦斯」成功的話，傷害 +30",
        "orientations": {
          "stand": "你上一回合「毒瓦斯」成功的話，傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "你上一回合「毒瓦斯」成功的話，傷害 +30",
          "facedown": "你上一回合「毒瓦斯」成功的話，傷害 +30",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW01-059",
        "name": "污泥衝撞",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 20 傷害",
          "faceup": "自己受到 20 傷害",
          "facedown": "自己受到 20 傷害",
          "left": "傷害 +40",
          "right": "傷害 +40"
        }
      },
      {
        "code": "EBW01-060",
        "name": "騷擾毒液",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手上一回合能量骰子失敗的話，傷害 +50",
        "orientations": {
          "stand": "對手上一回合能量骰子失敗的話，傷害 +50",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "對手上一回合能量骰子失敗的話，傷害 +50",
          "right": "對手上一回合能量骰子失敗的話，傷害 +50"
        }
      }
    ]
  },
  {
    "id": "greninja",
    "code": "EBC02-001",
    "series": "explore",
    "name": {
      "zh-TW": "甲賀忍蛙",
      "en": "Greninja",
      "ja": "甲賀忍蛙"
    },
    "image": "/images/pokemon/greninja.webp",
    "type": "water",
    "weakness": "grass",
    "hp": 120,
    "accent": "#3d89a6",
    "moves": [
      {
        "code": "EBW02-001",
        "name": "攀瀑",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-002",
        "name": "變幻斬",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "更換你一顆能量骰子的改裝晶片",
        "orientations": {
          "stand": "更換你一顆能量骰子的改裝晶片",
          "upside": "僅基礎傷害",
          "faceup": "更換你一顆能量骰子的改裝晶片",
          "facedown": "僅基礎傷害",
          "left": "更換你一顆能量骰子的改裝晶片",
          "right": "更換你一顆能量骰子的改裝晶片"
        }
      },
      {
        "code": "EBW02-003",
        "name": "飛水手裡劍",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 角色骰子每成功一次，傷害 +20",
        "orientations": {
          "stand": "角色骰子每成功一次，傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "角色骰子每成功一次，傷害 +20",
          "right": "角色骰子每成功一次，傷害 +20"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "EBW02-004",
        "name": "影子偷襲",
        "type": "psychic",
        "cost": [
          "psychic",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-005",
        "name": "暗襲要害",
        "type": "dark",
        "cost": [
          "dark",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "傷害 +30",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-006",
        "name": "水槍",
        "type": "water",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-007",
        "name": "霞斬",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-008",
        "name": "分身術",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 角色骰子每成功一次，傷害 +40",
        "orientations": {
          "stand": "角色骰子每成功一次，傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "角色骰子每成功一次，傷害 +40",
          "right": "角色骰子每成功一次，傷害 +40"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "EBW02-009",
        "name": "起草",
        "type": "grass",
        "cost": [
          "grass",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-010",
        "name": "踢倒",
        "type": "fighting",
        "cost": [
          "fighting",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      }
    ]
  },
  {
    "id": "tinkatink",
    "code": "EBC02-002",
    "series": "explore",
    "name": {
      "zh-TW": "小鍛匠",
      "en": "Tinkatink",
      "ja": "小鍛匠"
    },
    "image": "/images/pokemon/tinkatink.webp",
    "type": "psychic",
    "weakness": "fire",
    "hp": 120,
    "accent": "#9b4db8",
    "moves": [
      {
        "code": "EBW02-011",
        "name": "敲打",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-012",
        "name": "妖精之風",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "EBW02-013",
        "name": "臂錘",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +60 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "傷害 +60",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "傷害 +60",
          "facedown": "傷害 +60",
          "left": "你下一回合，能量骰子數量 -2",
          "right": "你下一回合，能量骰子數量 -2"
        }
      },
      {
        "code": "EBW02-014",
        "name": "嬉鬧",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +40",
          "right": "傷害 +40"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "EBW02-015",
        "name": "金屬爪",
        "type": "steel",
        "cost": [
          "steel",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-016",
        "name": "毒擊",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +10",
          "right": "傷害 +10"
        }
      },
      {
        "code": "EBW02-017",
        "name": "吸取之吻",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 10 HP / 傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 10 HP"
      },
      {
        "code": "EBW02-018",
        "name": "撕咬",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "EBW02-019",
        "name": "瘋狂踩踏",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +50 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +50",
          "upside": "自己受到 30 傷害",
          "faceup": "自己受到 30 傷害",
          "facedown": "自己受到 30 傷害",
          "left": "傷害 +50",
          "right": "傷害 +50"
        }
      },
      {
        "code": "EBW02-020",
        "name": "奇妙衝擊",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +60",
        "orientations": {
          "stand": "傷害 +60",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +60",
          "facedown": "傷害 +60",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "sableye",
    "code": "EBC02-003",
    "series": "explore",
    "name": {
      "zh-TW": "勾魂眼",
      "en": "Sableye",
      "ja": "勾魂眼"
    },
    "image": "/images/pokemon/sableye.webp",
    "type": "dark",
    "weakness": "psychic",
    "hp": 120,
    "accent": "#5d5278",
    "moves": [
      {
        "code": "EBW02-021",
        "name": "指甲抓擊",
        "type": "dark",
        "cost": [
          "dark"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "傷害 +10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-022",
        "name": "出奇一擊",
        "type": "dark",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "傷害 +20",
          "faceup": "僅基礎傷害",
          "facedown": "傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-023",
        "name": "挖洞",
        "type": "dark",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 30,
        "effect": "invincible",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "選對手的 1 顆能量骰子重擲",
        "orientations": {
          "stand": "選對手的 1 顆能量骰子重擲",
          "upside": "僅基礎傷害",
          "faceup": "選對手的 1 顆能量骰子重擲",
          "facedown": "僅基礎傷害",
          "left": "選對手的 1 顆能量骰子重擲",
          "right": "選對手的 1 顆能量骰子重擲"
        }
      },
      {
        "code": "EBW02-024",
        "name": "偷襲之風",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "由你指定對手要使用的招式",
        "orientations": {
          "stand": "由你指定對手要使用的招式",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "由你指定對手要使用的招式",
          "right": "由你指定對手要使用的招式"
        }
      },
      {
        "code": "EBW02-025",
        "name": "冰凍之風",
        "type": "water",
        "cost": [
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-026",
        "name": "惡之爪",
        "type": "dark",
        "cost": [
          "dark"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-027",
        "name": "滾動",
        "type": "dark",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "把對手的角色骰子擺成【趴臥】",
        "orientations": {
          "stand": "把對手的角色骰子擺成【趴臥】",
          "upside": "僅基礎傷害",
          "faceup": "把對手的角色骰子擺成【趴臥】",
          "facedown": "把對手的角色骰子擺成【趴臥】",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-028",
        "name": "惡之波動",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-029",
        "name": "寶石閃光",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark",
          "dark"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "選對手的 2 顆能量骰子重擲",
        "orientations": {
          "stand": "選對手的 2 顆能量骰子重擲",
          "upside": "僅基礎傷害",
          "faceup": "選對手的 2 顆能量骰子重擲",
          "facedown": "僅基礎傷害",
          "left": "選對手的 2 顆能量骰子重擲",
          "right": "選對手的 2 顆能量骰子重擲"
        }
      },
      {
        "code": "EBW02-030",
        "name": "幻象光線",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "aggron",
    "code": "EBC02-004",
    "series": "explore",
    "name": {
      "zh-TW": "波士可多拉",
      "en": "Aggron",
      "ja": "波士可多拉"
    },
    "image": "/images/pokemon/aggron.webp",
    "type": "steel",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#59636e",
    "moves": [
      {
        "code": "EBW02-031",
        "name": "金屬爪",
        "type": "steel",
        "cost": [
          "steel"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-032",
        "name": "鋼鐵頭槌",
        "type": "steel",
        "cost": [
          "steel",
          "steel"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "EBW02-033",
        "name": "暴君護盾",
        "type": "steel",
        "cost": [
          "steel",
          "steel",
          "steel"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "40 以下的傷害無效",
        "orientations": {
          "stand": "40 以下的傷害無效",
          "upside": "僅基礎傷害",
          "faceup": "40 以下的傷害無效",
          "facedown": "40 以下的傷害無效",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-034",
        "name": "突擊",
        "type": "steel",
        "cost": [
          "steel",
          "steel",
          "steel",
          "steel"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 自己受到 40 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 40 傷害",
          "faceup": "傷害 +40",
          "facedown": "自己受到 40 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-035",
        "name": "岩石封鎖",
        "type": "fighting",
        "cost": [
          "fighting",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "對手下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-036",
        "name": "衝撞",
        "type": "steel",
        "cost": [
          "steel"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "傷害 +10",
          "right": "傷害 +10"
        }
      },
      {
        "code": "EBW02-037",
        "name": "鋼鐵身軀",
        "type": "steel",
        "cost": [
          "steel",
          "steel"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "30 以下的傷害無效",
        "orientations": {
          "stand": "30 以下的傷害無效",
          "upside": "僅基礎傷害",
          "faceup": "30 以下的傷害無效",
          "facedown": "僅基礎傷害",
          "left": "30 以下的傷害無效",
          "right": "30 以下的傷害無效"
        }
      },
      {
        "code": "EBW02-038",
        "name": "強力鋼尾",
        "type": "steel",
        "cost": [
          "steel",
          "steel",
          "steel"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "上一回合沒有受到傷害的話，傷害 +40",
        "orientations": {
          "stand": "上一回合沒有受到傷害的話，傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "上一回合沒有受到傷害的話，傷害 +40",
          "right": "上一回合沒有受到傷害的話，傷害 +40"
        }
      },
      {
        "code": "EBW02-039",
        "name": "鐵頭",
        "type": "steel",
        "cost": [
          "steel",
          "steel",
          "steel"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "傷害 +20",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-040",
        "name": "冰凍拳",
        "type": "water",
        "cost": [
          "water",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      }
    ]
  },
  {
    "id": "rayquaza",
    "code": "EBC02-005",
    "series": "explore",
    "name": {
      "zh-TW": "烈空坐",
      "en": "Rayquaza",
      "ja": "烈空坐"
    },
    "image": "/images/pokemon/rayquaza.webp",
    "type": "dragon",
    "weakness": "dragon",
    "hp": 120,
    "accent": "#6f59b0",
    "moves": [
      {
        "code": "EBW02-041",
        "name": "劈開",
        "type": "dragon",
        "cost": [
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +10",
          "right": "傷害 +10"
        }
      },
      {
        "code": "EBW02-042",
        "name": "龍之波動",
        "type": "dragon",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "傷害 +30",
          "facedown": "你下一回合，能量骰子數量 -2",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-043",
        "name": "廣域破壞",
        "type": "dragon",
        "cost": [
          "fire",
          "fire",
          "electric"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，能量骰子數量 -1",
          "right": "對手下一回合，能量骰子數量 -1"
        }
      },
      {
        "code": "EBW02-044",
        "name": "逆鱗暴走",
        "type": "dragon",
        "cost": [
          "fire",
          "fire",
          "fire",
          "electric",
          "electric"
        ],
        "damage": 60,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +60",
        "orientations": {
          "stand": "傷害 +60",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +60",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-045",
        "name": "龍焰",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "自己受到 30 傷害",
          "faceup": "自己受到 30 傷害",
          "facedown": "自己受到 30 傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "EBW02-046",
        "name": "龍捲風",
        "type": "dragon",
        "cost": [
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "傷害 +10",
          "right": "傷害 +10"
        }
      },
      {
        "code": "EBW02-047",
        "name": "龍爪",
        "type": "dragon",
        "cost": [
          "fire",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-048",
        "name": "龍尾",
        "type": "dragon",
        "cost": [
          "fire",
          "electric",
          "electric"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "EBW02-049",
        "name": "龍之爆發",
        "type": "dragon",
        "cost": [
          "fire",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "每有 1 個電能量，傷害 +20",
        "orientations": {
          "stand": "每有 1 個電能量，傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "每有 1 個電能量，傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-050",
        "name": "打雷",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +60",
        "orientations": {
          "stand": "傷害 +60",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "chansey",
    "code": "EBC02-006",
    "series": "explore",
    "name": {
      "zh-TW": "吉利蛋",
      "en": "Chansey",
      "ja": "吉利蛋"
    },
    "image": "/images/pokemon/chansey.webp",
    "type": "normal",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#91876b",
    "moves": [
      {
        "code": "EBW02-051",
        "name": "拍擊",
        "type": "normal",
        "cost": [
          "flying",
          "flying"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-052",
        "name": "機會擲骰",
        "type": "normal",
        "cost": [
          "flying",
          "flying"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合可以重擲 / 你下一回合可以重擲 2 次",
        "orientations": {
          "stand": "你下一回合可以重擲 2 次",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合可以重擲"
      },
      {
        "code": "EBW02-053",
        "name": "滾滾攻擊",
        "type": "normal",
        "cost": [
          "flying",
          "flying",
          "flying"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +50",
        "orientations": {
          "stand": "傷害 +50",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-054",
        "name": "吸取之吻",
        "type": "normal",
        "cost": [
          "flying",
          "flying",
          "flying",
          "flying"
        ],
        "damage": 30,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 50 HP",
        "orientations": {
          "stand": "回復 50 HP",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-055",
        "name": "暗影球",
        "type": "psychic",
        "cost": [
          "psychic",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-056",
        "name": "拍打",
        "type": "normal",
        "cost": [
          "flying"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-057",
        "name": "生蛋",
        "type": "normal",
        "cost": [
          "flying",
          "flying"
        ],
        "damage": 0,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 20 HP / HP 全部回復",
        "orientations": {
          "stand": "HP 全部回復",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 20 HP"
      },
      {
        "code": "EBW02-058",
        "name": "幸運拳",
        "type": "normal",
        "cost": [
          "flying",
          "flying",
          "flying"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合可以重擲",
        "orientations": {
          "stand": "你下一回合可以重擲",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-059",
        "name": "捨身撞擊",
        "type": "normal",
        "cost": [
          "flying",
          "flying",
          "flying",
          "flying"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +60",
        "orientations": {
          "stand": "傷害 +60",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "EBW02-060",
        "name": "噴射火焰",
        "type": "fire",
        "cost": [
          "fire",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "ivysaur",
    "code": "ESC01-002",
    "series": "evolution",
    "name": {
      "zh-TW": "妙蛙草",
      "en": "Ivysaur",
      "ja": "妙蛙草"
    },
    "image": "/images/pokemon/ivysaur.webp",
    "type": "grass",
    "weakness": "fire",
    "hp": 150,
    "accent": "#4f9a65",
    "moves": [
      {
        "code": "ESW01-005",
        "name": "葉片撞擊",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "傷害 +20",
          "right": "傷害 +20"
        }
      },
      {
        "code": "ESW01-006",
        "name": "催眠粉",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗",
        "orientations": {
          "stand": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗",
          "right": "對手下一回合，角色骰子擲出【趴臥】【橫躺（左）】【橫躺（右）】時，該招式失敗"
        }
      },
      {
        "code": "ESW01-007",
        "name": "超級吸取",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 40,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "回復 50 HP",
        "orientations": {
          "stand": "回復 50 HP",
          "upside": "僅基礎傷害",
          "faceup": "回復 50 HP",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW01-008",
        "name": "進化！",
        "type": "grass",
        "cost": [],
        "damage": 0,
        "effect": "evolve",
        "isEvolutionCard": true,
        "isEvolutionSetMove": true,
        "note": "同時擲進化骰與角色骰，擲出進化符號即進化（HP+30、能量骰+1） / 即使進化失敗，也能再進行一個回合。",
        "orientations": {
          "stand": "即使進化失敗，也能再進行一個回合。",
          "upside": "進化失敗（結束回合）",
          "faceup": "進化失敗（結束回合）",
          "facedown": "進化失敗（結束回合）",
          "left": "進化失敗（結束回合）",
          "right": "進化失敗（結束回合）"
        },
        "alwaysEffect": "同時擲進化骰子和角色骰子。擲出進化符號就能進化，HP 增加 30。"
      }
    ]
  },
  {
    "id": "venusaur",
    "code": "ESC01-003",
    "series": "evolution",
    "name": {
      "zh-TW": "妙蛙花",
      "en": "Venusaur",
      "ja": "妙蛙花"
    },
    "image": "/images/pokemon/venusaur.webp",
    "type": "grass",
    "weakness": "fire",
    "hp": 180,
    "accent": "#4f9a65",
    "moves": [
      {
        "code": "ESW01-009",
        "name": "能量吸取",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "對手下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -2",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -2",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，能量骰子數量 -2",
          "right": "對手下一回合，能量骰子數量 -2"
        }
      },
      {
        "code": "ESW01-010",
        "name": "光合作用",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "回復 20 HP / 再回復 40 HP",
        "orientations": {
          "stand": "再回復 40 HP",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "再回復 40 HP",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 20 HP"
      },
      {
        "code": "ESW01-011",
        "name": "飛葉風暴",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +50",
        "orientations": {
          "stand": "傷害 +50",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +50",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW01-012",
        "name": "花瓣龍捲",
        "type": "grass",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": "heal",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "每有 1 個草能量，回復 10 HP",
        "orientations": {
          "stand": "每有 1 個草能量，回復 10 HP",
          "upside": "僅基礎傷害",
          "faceup": "每有 1 個草能量，回復 10 HP",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW01-013",
        "name": "毒鞭",
        "type": "dark",
        "cost": [
          "dark",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "封鎖對手的 1 個招式",
        "orientations": {
          "stand": "封鎖對手的 1 個招式",
          "upside": "僅基礎傷害",
          "faceup": "封鎖對手的 1 個招式",
          "facedown": "僅基礎傷害",
          "left": "封鎖對手的 1 個招式",
          "right": "封鎖對手的 1 個招式"
        }
      }
    ]
  },
  {
    "id": "charmeleon",
    "code": "ESC02-002",
    "series": "evolution",
    "name": {
      "zh-TW": "火恐龍",
      "en": "Charmeleon",
      "ja": "火恐龍"
    },
    "image": "/images/pokemon/charmeleon.webp",
    "type": "fire",
    "weakness": "water",
    "hp": 150,
    "accent": "#d9623b",
    "moves": [
      {
        "code": "ESW02-005",
        "name": "持續噴火",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +40",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW02-006",
        "name": "灼熱煙幕",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "對手下一回合，角色骰子擲出【倒立】【趴臥】時，該招式失敗",
        "orientations": {
          "stand": "對手下一回合，角色骰子擲出【倒立】【趴臥】時，該招式失敗",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "對手下一回合，角色骰子擲出【倒立】【趴臥】時，該招式失敗",
          "right": "對手下一回合，角色骰子擲出【倒立】【趴臥】時，該招式失敗"
        }
      },
      {
        "code": "ESW02-007",
        "name": "火焰尾",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +30 / 招式失敗",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "招式失敗",
          "faceup": "傷害 +30",
          "facedown": "招式失敗",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW02-008",
        "name": "進化！",
        "type": "fire",
        "cost": [],
        "damage": 0,
        "effect": "evolve",
        "isEvolutionCard": true,
        "isEvolutionSetMove": true,
        "note": "同時擲進化骰與角色骰，擲出進化符號即進化（HP+30、能量骰+1） / 即使進化失敗，也能再進行一個回合。",
        "orientations": {
          "stand": "即使進化失敗，也能再進行一個回合。",
          "upside": "進化失敗（結束回合）",
          "faceup": "進化失敗（結束回合）",
          "facedown": "進化失敗（結束回合）",
          "left": "進化失敗（結束回合）",
          "right": "進化失敗（結束回合）"
        },
        "alwaysEffect": "同時擲進化骰子和角色骰子。擲出進化符號就能進化，HP 增加 30。"
      }
    ]
  },
  {
    "id": "charizard",
    "code": "ESC02-003",
    "series": "evolution",
    "name": {
      "zh-TW": "噴火龍",
      "en": "Charizard",
      "ja": "噴火龍"
    },
    "image": "/images/pokemon/charizard.webp",
    "type": "fire",
    "weakness": "water",
    "hp": 180,
    "accent": "#d9623b",
    "moves": [
      {
        "code": "ESW02-009",
        "name": "火焰加速",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "你下一回合，能量骰子數量 +2",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +2",
          "upside": "僅基礎傷害",
          "faceup": "你下一回合，能量骰子數量 +2",
          "facedown": "你下一回合，能量骰子數量 +2",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW02-010",
        "name": "火焰之翼",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +40 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +40",
          "right": "傷害 +40"
        }
      },
      {
        "code": "ESW02-011",
        "name": "烈焰風暴",
        "type": "fire",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "每有 1 個火能量，傷害 +10",
        "orientations": {
          "stand": "每有 1 個火能量，傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "每有 1 個火能量，傷害 +10",
          "right": "每有 1 個火能量，傷害 +10"
        }
      },
      {
        "code": "ESW02-012",
        "name": "爆炸烈焰",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire",
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 100,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +100",
        "orientations": {
          "stand": "傷害 +100",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +100",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW02-013",
        "name": "雷電拳",
        "type": "electric",
        "cost": [
          "electric",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      }
    ]
  },
  {
    "id": "wartortle",
    "code": "ESC03-002",
    "series": "evolution",
    "name": {
      "zh-TW": "卡咪龜",
      "en": "Wartortle",
      "ja": "卡咪龜"
    },
    "image": "/images/pokemon/wartortle.webp",
    "type": "water",
    "weakness": "electric",
    "hp": 150,
    "accent": "#3d89a6",
    "moves": [
      {
        "code": "ESW03-005",
        "name": "浪花飛濺",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "傷害 +30",
          "right": "傷害 +30"
        }
      },
      {
        "code": "ESW03-006",
        "name": "硬殼重壓",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "受到的傷害 -30",
        "orientations": {
          "stand": "受到的傷害 -30",
          "upside": "僅基礎傷害",
          "faceup": "受到的傷害 -30",
          "facedown": "受到的傷害 -30",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW03-007",
        "name": "水流尾",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "傷害 +30",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW03-008",
        "name": "進化！",
        "type": "water",
        "cost": [],
        "damage": 0,
        "effect": "evolve",
        "isEvolutionCard": true,
        "isEvolutionSetMove": true,
        "note": "同時擲進化骰與角色骰，擲出進化符號即進化（HP+30、能量骰+1） / 即使進化失敗，也能再進行一個回合。",
        "orientations": {
          "stand": "即使進化失敗，也能再進行一個回合。",
          "upside": "進化失敗（結束回合）",
          "faceup": "進化失敗（結束回合）",
          "facedown": "進化失敗（結束回合）",
          "left": "進化失敗（結束回合）",
          "right": "進化失敗（結束回合）"
        },
        "alwaysEffect": "同時擲進化骰子和角色骰子。擲出進化符號就能進化，HP 增加 30。"
      }
    ]
  },
  {
    "id": "blastoise",
    "code": "ESC03-003",
    "series": "evolution",
    "name": {
      "zh-TW": "水箭龜",
      "en": "Blastoise",
      "ja": "水箭龜"
    },
    "image": "/images/pokemon/blastoise.webp",
    "type": "water",
    "weakness": "electric",
    "hp": 180,
    "accent": "#3d89a6",
    "moves": [
      {
        "code": "ESW03-009",
        "name": "硬殼衝擊",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "受到的傷害 -30",
        "orientations": {
          "stand": "受到的傷害 -30",
          "upside": "僅基礎傷害",
          "faceup": "受到的傷害 -30",
          "facedown": "僅基礎傷害",
          "left": "受到的傷害 -30",
          "right": "受到的傷害 -30"
        }
      },
      {
        "code": "ESW03-010",
        "name": "雙重發射",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "擲角色骰子 2 次 / 角色骰子每成功一次，傷害 +50",
        "orientations": {
          "stand": "角色骰子每成功一次，傷害 +50",
          "upside": "僅基礎傷害",
          "faceup": "角色骰子每成功一次，傷害 +50",
          "facedown": "角色骰子每成功一次，傷害 +50",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "ESW03-011",
        "name": "水流怒濤",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "HP 在 50 以下時，傷害 +80",
        "orientations": {
          "stand": "HP 在 50 以下時，傷害 +80",
          "upside": "僅基礎傷害",
          "faceup": "HP 在 50 以下時，傷害 +80",
          "facedown": "HP 在 50 以下時，傷害 +80",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW03-012",
        "name": "激流護盾",
        "type": "water",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": "disrupt",
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "每有 1 個水能量，受到的傷害 -10",
        "orientations": {
          "stand": "每有 1 個水能量，受到的傷害 -10",
          "upside": "僅基礎傷害",
          "faceup": "每有 1 個水能量，受到的傷害 -10",
          "facedown": "每有 1 個水能量，受到的傷害 -10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "ESW03-013",
        "name": "真氣彈",
        "type": "fighting",
        "cost": [
          "fighting",
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 80,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": true,
        "note": "傷害 +20 / 招式失敗",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "招式失敗",
          "faceup": "傷害 +20",
          "facedown": "招式失敗",
          "left": "招式失敗",
          "right": "招式失敗"
        }
      }
    ]
  }
]
export const SERIES_META = [
  { id: 'starter', labelKey: 'seriesStarter' },
  { id: 'explore', labelKey: 'seriesExplore' },
]

export const EFFECT_LABELS = {
  invincible: '無敵',
  shield: '防禦減傷',
  disrupt: '干擾',
  heal: '回復',
}
