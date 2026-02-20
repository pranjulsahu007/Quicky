export const workoutData: Record<string, Record<string, Record<string, Record<string, string>>>> = {
    // ==================== OFFICE (from Office Workout.xlsx) ====================
    Office: {
        Beginner: {
            'Strength 1min': {
                'Chair Squats': 'g4wigCx_1nQ',
                'Wall Push-Ups': 'MBWrYOXFOcU',
                'Desk Incline Push-Ups': 'VhrtOGoNZe8',
                'Calf Raises (Seated)': 'KayfKZ_1Iq4',
                'Calf Raises (Standing)': 'GeMqFNKJcpQ',
                'Standing Hip Hinge': 'JCHzPXQbn7E',
                'Static Lunges': 'WnI92Ga8I5Q',
                'Desk-Assisted Split Squat': 'qQnZ__vZ4XI',
                'Side Leg Raises': 'k91nwms7KB0',
                'Seated Knee Extensions': 'm34PSyddyJE',
            },
            'Cardio 1min': {
                'Knee Lifts': 'fYxksQqE0DA',
                'March in Place': 'x3Bf83KHLDY',
                'Side Step Touch': 'UvhUyZVJnoQ',
                'Standing Cross Crawl': 'mEUxAsVLMX8',
                'Arm Swings': 'rbWxsbeJ6Zs',
                'Silent Step-Out Jacks': 'C0wq6lZhIek',
                'Toe Taps (Seated)': 'Qh9ibN0wNhQ',
                'Mini Side Shuffle': 'YrQ-7qPitNk',
            },
            'Mobility 1min': {
                'SHOULDER ROLLS (FORWARD)': 'e0_nz1rn1ok',
                'SHOULDER ROLLS (BACKWARD)': 'nF3PfM_rCaQ',
                'Wrist Circles (Outward)': 'Z2kCs22c3b4',
                'Wrist Circles (Inward)': 'l5INbSKVtRY',
                'Thoracic Rotation (Seated)': '7dkFyifS9Iw',
                'Thoracic Rotation (Standing)': '79ND01SnF6A',
                'Ankle Circles (Outward)': '75fsZZCsxYw',
                'Ankle Circles (Inward)': 'cqCZtG_wicw',
                'Chest Fly Seated': 'UXzbmos2w50',
                'Side Bends': '2PnIj937LqU',
                'Standing Cat-Cow': 'inwTepSULG0',
                'Gentle Forward Fold': 'bVI4Lgo9qo4',
            },
            'Stretching 1min': {
                'Standing Quad Stretch': 'BO52e_oRNCM',
                'Seated Hamstring Stretch': 'gVVnb4mxs58',
                'Seated Glute Stretch': '0AJR5TPZ3e4',
                'Wrist + Forearm Stretch': 'HFjShOhC28A',
                'Upper Trap Stretch': 'Ykf5xsPbcBs',
                'Neck Side Stretch': 'oDfFPy21T8g',
                'Chest Opener Stretch Seated': 'NffgsDZAX_0',
                'Shoulder Stretch (across body)': 'c4tORbLAHYk',
                'Calf Stretch (Wall/Desk)': '4dhR2ME1VsU',
                'Hamstring Stretch Standing': 'EgCE7oI56Mg',
            },
        },
        Intermediate: {
            'Strength 1min': {
                'Narrow Squats': 'Yrp_ltQ7Whw',
                'Desk Dips (stable table only)': 'Eocma1aYtuU',
                'Wall Sit': 'w97Idq7cqQ8',
                'Slow-Tempo Squats (5-sec down)': 'gLvBzyURWn4',
                'Standing Kickbacks': 'I-X3rG7OaFI',
                'Pulse Lunges': '7ybv7oaIHOU',
                'Squat to Calf Raise': 'iSfLpEJ0b-k',
            },
            'Cardio 1min': {
                'Spot Jog (silent)': 'pKUBKkG2SdY',
                'Fast High Knees (low sound)': 'rbWxsbeJ6Zs',
                'Desk Mountain Climbers': '_6e9tNTHJjs',
                'Shadow Boxing': 'jWjwu-3_O18',
                'Power Knee Drives': 'dxkQczDPMc0',
                'Fast Cross Crawl': 'n5-PlCNnS3U',
                'Standing Burpee (no floor, no jump)': 'bIbmXFSvvmI',
                'Plank': 'r3WHKyon7vk',
                'Small Lateral Hops': 'bKt6jZiILc8',
            },
        },
    },

    // ==================== HOME (from Home Exercise.xlsx, sheet "Home") ====================
    Home: {
        Beginner: {
            // ---- 1 minute ----
            'Strength 1min': {
                'Squats': 'Z6zmns1zx1Y',
                'Static Lunges': 'kcKESdA8PaI',
                'Incline Push-Ups (bench/tree)': 'PaWN-kssntA',
                'Glute Bridge': 'HhWtu_YocgE',
                'Hip Hinge (no weight)': 'LPmCBqltnfE',
                'Reverse Lunges': 'Sup9x45aH9I',
                'Calf Raises': 'nXgKaDwOU34',
                'Chair-Assisted Split Squats': 'YJP6_dkztEA',
            },
            'Cardio 1min': {
                'March in Place': 'zrh6ycdaJ7c',
                'Knee Lifts': 'TxrWfZSacGc',
                'Step Touch': 'Z5sHbUlcalA',
                'Slow Spot Jog': 'Zf29otZhgeg',
                'Toe Taps (bench/step)': 'c7bF-PaRrYw',
                'Standing Cross Crawl': '10KBx2EIQes',
                'Walk-Out (no jump burpee)': '7HatGuR0nHs',
                'Low-Impact High Knees': '4UjLx53vPGI',
            },
            'Mobility 1min': {
                'Arm Rotation & Ankle Rotation': 'kSay7WANoag',
                'Cat & Camel & Hip Circles': '77cW9vmskH0',
                'Hip External Rotation & Neck Circles': 'a4GCBspCkus',
                'Standing Cat Cow & Hip Circles': 'v3veyDL3a8w',
                'Thoracic Spine Rotation & Wrist Mobility': 'LsfYTgO4V4A',
            },
            'Stretching 1min': {
                'Upper Trap stretch & Standing Quad Stretch': '3En4zvWL9oE',
                'Chest Opener Stretch & Standing Quad Stretch': 'rI_iJgBPPt8',
                'Shoulder Stretch & Calf Stretch': 'BxSZ9crRc50',
                'Side Bend Stretch & Standing Hamstring Stretch': 'FDmOytUkWrA',
            },

            // ---- 2 minutes ----
            'Strength 2min': {
                'Glute Bridge & Reverse Lunges': 'XCgu48wRJxA',
                'Hip Hinge & Calf Raises': 'z_sb0b5Ai08',
                'Incline Push Ups & Squats': '1xiBkkap80I',
                'Static Lunges & Chair Assisted Split Squats': '5ojkfXLFShI',
            },
            'Cardio 2min': {
                'Knee Lifts & WalkOuts': 'WYYatk19F5I',
                'March in Place & Slow Spot Jog': 's2rIGzAFGuA',
                'Toe Taps & WalkOuts': 'pXP8kCqweI0',
                'Step Touch & Standing Cross Crawl': 'LTFnqcQ0A04',
            },
            'Mobility 2min': {
                'Arm Rotation & Ankle Rotation & Cat & Camel & Hip Circles': '9Yy8ubOPFEw',
                'Hip External Rotation & Neck Circles & Standing Cat Cow & Hip Circles': 'JBwNWGUL33g',
                'Arm Rotation & Ankle Rotation & Thoracic Spine Rotation & Wrist Mobility': 'QtkW0yK6dRg',
            },
            'Stretching 2min': {
                'Chest Opener Stretch & Standing Quad Stretch & Shoulder Stretch & Calf Stretch': 'fAW1HU2IHfg',
                'Side Bend Stretch & Standing Hamstring Stretch & Upper Trap stretch & Standing Quad Stretch': 'o76Phvqw3z0',
            },

            // ---- 3 minutes ----
            'Strength 3min': {
                'Static Lunges & Hip Hinge & Chair Assisted Split Squats': 'TWSL4HRvGxk',
                'Static Lunges & Calf Raises & Incline Push Ups': 'XUvDLS1_tYw',
                'Glute Bridge & Incline Push Ups & Squats': 'vYCsgknSImw',
            },
            'Cardio 3min': {
                'Knee Lifts & Seated Toe Taps & WalkOuts': 'rPkZGITiLkA',
                'Knee Lifts & Step Touch & Slow Spot Jog': 'mL_PA4TDA8Y',
                'March in Place & Seated Toe Taps & Standing Cross Crawl': '68Ci8QVkN7M',
            },
            'Mobility 3min': {
                'HOME Exercises Arm Rotation & Ankle Rotation & Cat & Camel & Hip Circles & Hip External Rotation & Neck Circles': 'KQRP1gQq2E4',
                'HOME Exercises Standing Cat-Cow & Hip Circles & Thoracic Spine Rotation & Wrist Mobility & Hip External Rotation & Neck Circles': 'GhP7x2AQkIk',
            },
            'Stretching 3min': {
                'HOME Exercises Chest Opener Stretch & Standing Quad Stretch & Shoulder Stretch & Calf Stretch & Side Bend Stretch & Standing Hamstring Stretch': 'rIrPDY2NkDc',
                'HOME Exercises Upper Trap stretch & Standing Quad Stretch & Shoulder Stretch & Calf Stretch & Side Bend Stretch & Standing Hamstring Stretch': 'slJXgtkRXZ4',
            },

            // ---- 4 minutes ----
            'Strength 4min': {
                'LOWER BODY EXERCISE': 'HdTAOzo6P9U',
                'LOWER BODY EXERCISE 1': 'UqFwAd_jJD0',
                'LOWER BODY EXERCISE 2': '1armPTWElIQ',
                'LOWER BODY EXERCISE 3': 'St0g6sminhs',
                'LOWER BODY EXERCISE 4': 'Qb2hEwbp2cM',
                'LOWER BODY EXERCISE 5': 'ZhYlK9kxAq4',
                'LOWER BODY EXERCISE 6': 'O5K6fx72gEQ',
                'LOWER BODY EXERCISE 7': '7q9tioAkBiw',
                'LOWER BODY EXERCISE 8': 'ydu_7fam1Gg',
                'LOWER BODY EXERCISE 9': '-OUQxPlTgUU',
                'LOWER BODY EXERCISE 10': 'cL2pivQFJ84',
                'UPPER BODY EXERCISE': 'q2yMYp77wpM',
                'UPPER BODY EXERCISE 1': 'wUte5bpsFiY',
                'UPPER BODY EXERCISE 2': 'DzbsIy2C_Qk',
                'UPPER BODY EXERCISE 3': 'IkEsil9Ed1M',
                'UPPER BODY EXERCISE 4': '6HfluG7m9Qo',
            },

            // ---- 5 minutes ----
            'Strength 5min': {
                'LOWER BODY EXERCISE': 'mUahXYO_72E',
                'LOWER BODY EXERCISE 1': 'VIA4tNw_sP8',
                'LOWER BODY EXERCISE 2': '0FcrIXRgyCE',
                'LOWER BODY EXERCISE 3': 'i3E4o6Cmx3I',
                'LOWER BODY EXERCISE 4': 'PQYVbN-JBB0',
                'LOWER BODY EXERCISE 5': 'P1MyfbYPPAw',
                'LOWER BODY EXERCISE 6': '63bXXeh5SJo',
                'LOWER BODY EXERCISE 7': 'TfF4_IxrM2Y',
                'LOWER BODY EXERCISE 8': 'VorfoAe9BgI',
                'LOWER BODY EXERCISE 9': 'CRrUV1QIesk',
                'LOWER BODY EXERCISE 10': 'KeRck_GEdkQ',
                'UPPER BODY EXERCISE': 'sgMAMdlfpuk',
                'UPPER BODY EXERCISE 1': 'RvS6GTNLvAA',
                'UPPER BODY EXERCISE 2': 'pnXUkUmGaRA',
                'UPPER BODY EXERCISE 3': '95XDtKVl7h4',
                'UPPER BODY EXERCISE 4': 'wSL-42iJQKs',
            },
        },
        Intermediate: {
            // ---- 1 minute ----
            'Strength 1min': {
                'Push-Ups (regular)': 'garltF-WWuc',
                'Decline Push-Ups': '2OZlaUJEAeo',
                'Jump Squats': 'Yq69iipXwjE',
                'Walking Lunges': 'sFYuoGIoF3k',
                'Single-Leg Glute Bridge': 'PrxMtKz2ky4',
                'Plank': 'QZjjpuKAsio',
                'Plank to Push-Up': 'xhPPOly0CW0',
                'Squat + Calf Raise Combo': 'm2UXxfAC3Xk',
            },
            'Cardio 1min': {
                'Spot Run': 'MdsoEQmQVNg',
                'Jumping Jacks': 'GRn9aW8o27U',
                'Mountain Climbers': 'i-o1EGvizA0',
                'Burpees (no push-up)': 'NtnYDjbJf1s',
                'Fast Lateral Shuffle (small space)': 'HA-ARuumobM',
                'Skaters': 'hYC8-Llic54',
                'Plank Jacks': 'TbuzuQR0wTY',
                'Micro Tuck Jumps / Knee Drive Hops': 'a5STbAZbKlA',
            },

            // ---- 2 minutes ----
            'Strength 2min': {
                'Plank & Squats + Calf Raises Combo': 'sFjK15FgUcg',
                'Push Ups & Jump Squats': 'eM1PTKzxgz0',
                'Single Leg Glute Bridge & Plank to Push Ups': 'zV6Jjv4j4qM',
                'Walking Lunges & Decline Push Ups': '53SKxvXzUDc',
            },
            'Cardio 2min': {
                'Fast Lateral Shuffle & Knee Drive Hops': 'Ira9lxuJzWU',
                'Jumping Jacks & Burpees': 'GYtfbzEU200',
                'Mountain Climbers & Skaters': 'lQVOEldxp74',
                'Spot Run & Plank Jack': 'c5p_2RWWLJg',
            },

            // ---- 3 minutes ----
            'Strength 3min': {
                'Push Ups & Walking Lunges & Jump Squats': 'kd-geHel3OI',
                'Plank & Single Leg Glute Bridge & Decline Push Ups': '9RV5lAPbq_k',
                'Walking Lunges & Squats + Calf Raises Combo & Plank to Push Ups': 'NnJ9rM1m_QQ',
            },
            'Cardio 3min': {
                'Burpees & Fast Lateral Shuffle & Skaters': 'gnTSWC42yqY',
                'Skaters & Plank Jack & Knee Drive Hops': 'hMj4Z9xfsqQ',
                'Spot Run & Jumping Jacks & Mountain Climbers': 'KqvxMsttxgQ',
            },
        },
    },

    // ==================== OFFICE (from Home Exercise.xlsx, sheet "Office") ====================
    Office_Detailed: {
        Beginner: {
            // ---- 1 minute (individual) ----
            'Strength 1min': {
                'Chair Squats': 'g4wigCx_1nQ',
                'Wall Push-Ups': 'MBWrYOXFOcU',
                'Desk Incline Push-Ups': 'VhrtOGoNZe8',
                'Calf Raises (Seated)': 'KayfKZ_1Iq4',
                'Calf Raises (Standing)': 'GeMqFNKJcpQ',
                'Standing Hip Hinge': 'JCHzPXQbn7E',
                'Static Lunges': 'WnI92Ga8I5Q',
                'Desk-Assisted Split Squat': 'qQnZ__vZ4XI',
                'Side Leg Raises': 'k91nwms7KB0',
                'Seated Knee Extensions': 'm34PSyddyJE',
            },
            'Cardio 1min': {
                'Knee Lifts': 'fYxksQqE0DA',
                'March in Place': 'x3Bf83KHLDY',
                'Side Step Touch': 'UvhUyZVJnoQ',
                'Standing Cross Crawl': 'mEUxAsVLMX8',
                'Arm Swings': 'rbWxsbeJ6Zs',
                'Silent Step-Out Jacks': 'C0wq6lZhIek',
                'Toe Taps (Seated)': 'Qh9ibN0wNhQ',
                'Mini Side Shuffle': 'YrQ-7qPitNk',
            },
            'Mobility 1min': {
                // left column
                'SHOULDER ROLLS (FORWARD)': 'e0_nz1rn1ok',
                'SHOULDER ROLLS (BACKWARD)': 'nF3PfM_rCaQ',
                'Wrist Circles (Outward)': 'Z2kCs22c3b4',
                'Wrist Circles (Inward)': 'l5INbSKVtRY',
                'Thoracic Rotation (Seated)': '7dkFyifS9Iw',
                'Thoracic Rotation (Standing)': '79ND01SnF6A',
                'Ankle Circles (Outward)': '75fsZZCsxYw',
                'Ankle Circles (Inward)': 'cqCZtG_wicw',
                'Chest Fly Seated': 'UXzbmos2w50',
                'Side Bends': '2PnIj937LqU',
                'Standing Cat-Cow': 'inwTepSULG0',
                'Gentle Forward Fold': 'bVI4Lgo9qo4',
                // right column
                'SHOULDER ROLLS': 'oddB2J2TtKQ',
                'Wrist Circles': 'zMoPC8Xch2s',
                'OFFICE Thoracic Rotation (Seated & Standing)': 'TjxFw8jBYo8',
                'Ankle Circles': 'fVV_4HmmXSM',
                'Chest Fly Seated & Side Bend': 'KUaOkjKHDVU',
                'Cat Cow Standing & Gentle Forward Fold': 'rP9Hdmr8Gf4',
            },
            'Stretching 1min': {
                // left column
                'Standing Quad Stretch': 'BO52e_oRNCM',
                'Seated Hamstring Stretch': 'gVVnb4mxs58',
                'Seated Glute Stretch': '0AJR5TPZ3e4',
                'Wrist + Forearm Stretch': 'HFjShOhC28A',
                'Upper Trap Stretch': 'Ykf5xsPbcBs',
                'Neck Side Stretch': 'oDfFPy21T8g',
                'Chest Opener Stretch Seated': 'NffgsDZAX_0',
                'Shoulder Stretch (across body)': 'c4tORbLAHYk',
                'Calf Stretch (Wall/Desk)': '4dhR2ME1VsU',
                'Hamstring Stretch Standing': 'EgCE7oI56Mg',
                // right column
                'Shoulder Stretch & Standing Quad Stretch': 'peYB6k3wsRw',
                'Upper Trap Stretch & Wrist & Forearm Stretches': 'lly_xqUTcoc',
                'Calf Stretch DESK & Chest Opener Stretch': 'zF3uXs71zic',
                'Glute Stretch & Hamstring Stretch Seated': 'coDgCzSwt8k',
                'Hamstring Stretch Standing & Neck Side Stretch': '8EjbL4pxjD4',
            },

            // ---- 2 minutes ----
            'Strength 2min': {
                'Desk Push Ups & Standing Hip Hinge': '_cCAv6gnB04',
                'Side Leg Raises & Knee Extensions Seated': '7XzpQlTRkUM',
                'Static Lunges & Desk Assisted Split Squat': 'FAFiH_2PJb0',
                'Calf Raises (Seated & Standing)': 'ifk6fcU8lw0',
                'Chair Squats & Wall Push Ups': '8vMPnBsnkRw',
            },
            'Cardio 2min': {
                'Knee Lifts & Arm Swings': 'RHHYzKScp7Y',
                'March in Place & Side Step Touch': 'pwGPNcmwl2I',
                'Silent Step Out Jacks & Toe Taps Seated': 'MYLKmUo4-WY',
                'Standing Cross Crawl & Mini Side Shuffle': 'BpYeshVB4SM',
            },
            'Mobility 2min': {
                'Ankle Circles & Cat cow Standing & Gentle Forward Fold': 'DswjuUQ5Y5k',
                'Chest Fly (Seated) & Side Bend & SHOULDER ROLLS': 'iod6PaTdd98',
                'Thoracic Rotation (Seated & Standing) & Wrist Circles': 'x-gBf8SaWus',
            },
            'Stretching 2min': {
                'Calf Stretch (DESK) & Chest Opener Stretch & Glute Stretch & Hamstring Stretch (Seated)': 'c9qqpmYcr5s',
                'Hamstring Stretch Standing & Neck Side Stretch & Shoulder Stretch & Standing Quad Stretch': '6hfcQRXABVE',
                'Upper Trap Stretch & Wrist & Forearm Stretches & Calf Stretch DESK & Chest Opener Stretch': 'mKrSrt5e0Jc',
            },

            // ---- 3 minutes ----
            'Strength 3min': {
                'Desk Push Ups & Calf Raises (Seated & Standing)': 'mASSPwzXCfU',
                'Knee Extensions Seated & Side Leg Raises & Standing Hip Hinge': 'WKCGIhaiSAo',
                'Static Lunges & Desk Assisted Split Squat & Side Leg Raises': 'TM6cjDnHXMY',
                'Chair Squats & Wall Push Ups & Standing Hip Hinge': 'KeuB1lt9K0U',
            },
            'Cardio 3min': {
                'Arm Swings & Silent Step Out Jacks & Toe Taps Seated': 'UjMl1nVMpyc',
                'Knee Lifts & Side Step Touch & Arm Swings': 'MkpYAfhHTJw',
                'March in Place & Standing Cross Crawl & Mini Side Shuffle': 'CDayf9agFNc',
            },
            'Mobility 3min': {
                'Ankle Circles & Cat cow Standing & Gentle Forward Fold & Chest Fly Seated & Side Bends': '10-KbRs5YGo',
                'SHOULDER ROLLS & Thoracic Rotation Seated & Standing & Wrist Circles': 'VK8jqLAxOBY',
            },
            'Stretching 2min_extra': {   // second stretching 2min block
                'Calf Stretch (DESK) & Chest Opener Stretch & Glute Stretch & Hamstring Stretch (Seated) & Hamstring Stretch (Standing) & Neck Side Stretch': 'Jv1kHpiMFcA',
                'Shoulder Stretch & Standing Quad Stretch & Upper Trap Stretch & Wrist & Forearm Stretches & Calf Stretch (DESK) & Chest Opener Stretch': 'qB9v4zFq8Cs',
            },

            // ---- 4 minutes ----
            'Strength 4min': {
                'LOWER BODY EXERCISE': '9ecr7FZnvCo',
                'LOWER BODY EXERCISE 1': 'j0ZATDC9LYE',
                'LOWER BODY EXERCISE 2': 'juzi5u1G2tw',
                'LOWER BODY EXERCISE 3': 'cxP-UYj2HHk',
                'LOWER BODY EXERCISE 4': '9ka2pnlQgko',
                'LOWER BODY EXERCISE 5': '8uuvcB86iZw',
                'LOWER BODY EXERCISE 6': 'jvP7CSJldQU',
                'LOWER BODY EXERCISE 7': 'yPRKBYl8Z-k',
                'LOWER BODY EXERCISE 8': 'W-mzKFlrVis',
                'LOWER BODY EXERCISE 9': 'd6646FXcgnU',
                'UPEER BODY EXERCISE': 'UOu4B6437e4',
                'UPEER BODY EXERCISE 1': 'ABvNYSYyr2A',
                'UPEER BODY EXERCISE 2': '9kwJC60BR4o',
            },
        },
        Intermediate: {
            // ---- 1 minute ----
            'Strength 1min': {
                'Narrow Squats': 'Yrp_ltQ7Whw',
                'Desk Dips (stable table only)': 'Eocma1aYtuU',
                'Wall Sit': 'w97Idq7cqQ8',
                'Slow-Tempo Squats (5-sec down)': 'gLvBzyURWn4',
                'Standing Kickbacks': 'I-X3rG7OaFI',
                'Pulse Lunges': '7ybv7oaIHOU',
                'Squat to Calf Raise': 'iSfLpEJ0b-k',
            },
            'Cardio 1min': {
                'Spot Jog (silent)': 'pKUBKkG2SdY',
                'Fast High Knees (low sound)': 'rbWxsbeJ6Zs',
                'Desk Mountain Climbers': '_6e9tNTHJjs',
                'Shadow Boxing': 'jWjwu-3_O18',
                'Power Knee Drives': 'dxkQczDPMc0',
                'Fast Cross Crawl': 'n5-PlCNnS3U',
                'Standing Burpee (no floor, no jump)': 'bIbmXFSvvmI',
                'Plank': 'r3WHKyon7vk',
                'Small Lateral Hops': 'bKt6jZiILc8',
            },

            // ---- 2 minutes ----
            'Strength 2min': {
                'Desk Dips & Squat to Calf Raise': 'QLGxymnnSIk',
                'Narrow Squats & Kickbacks Standing': 'ykw7JXErJSo',
                'WALL SIT & Slow Tempo Squats (5 Seconds Down)': 'JKYdi-_Belg',
                'Desk Dips & Pulse Lunges': 'GRS4zHAWifk',
            },
            'Cardio 2min': {
                'Mountain Climber Desk & Small Lateral Hops': 'oprHJt-cTcs',
                'Shadow Boxing & Power Knee Drive': 'ggAVkUAQ6sc',
                'Spot Jog & Standing Burpees': '1pqVsaB1O48',
                'Fast Cross Crawl & Shadow Boxing': 'AzlRQDbpVHU',
                'Fast High Knees & Plank': 'r0Nu8x3Ys-s',
            },

            // ---- 3 minutes ----
            'Strength 3min': {
                'Narrow Squats & Kickbacks Standing & Pulse Lunges': 'j-ZoGlsNBrA',
                'Slow Tempo Squats 5 Seconds Down & Kickbacks Standing & Squat to Calf Raise': 'QUnW3eqF_7A',
                'Desk Dips & WALL SIT & Kickbacks Standing': 'orPZdc4RL-Q',
            },
            'Cardio 3min': {
                'Mountain Climber (Desk) & Fast Cross Crawl & Small Lateral Hops': 'd1vYdRdKjRE',
                'Spot Jog & Shadow Boxing & Power Knee Drive': '3wgYuzREVNU',
                'Standing Burpees & Fast High Knees & Plank': 'evgWysZMNfY',
            },
        },
    },

    // ==================== SHEET2 (30 sec routines from Home Exercise.xlsx) ====================
    Sheet2: {
        Beginner: {
            'Mobility 30sec': {
                'SHOULDER ROLLS (FORWARD)': 'e0_nz1rn1ok',
                'SHOULDER ROLLS (BACKWARD)': 'nF3PfM_rCaQ',
                'Wrist Circles (Outward)': 'Z2kCs22c3b4',
                'Wrist Circles (Inward)': 'l5INbSKVtRY',
                'Thoracic Rotation (Seated)': '7dkFyifS9Iw',
                'Thoracic Rotation (Standing)': '79ND01SnF6A',
                'Ankle Circles (Outward)': '75fsZZCsxYw',
                'Ankle Circles (Inward)': 'cqCZtG_wicw',
                'Chest Fly Seated': 'UXzbmos2w50',
                'Side Bends': '2PnIj937LqU',
                'Standing Cat-Cow': 'inwTepSULG0',
                'Gentle Forward Fold': 'bVI4Lgo9qo4',
            },
            'Stretching 30sec': {
                'Standing Quad Stretch': 'BO52e_oRNCM',
                'Seated Hamstring Stretch': 'gVVnb4mxs58',
                'Seated Glute Stretch': '0AJR5TPZ3e4',
                'Wrist + Forearm Stretch': 'HFjShOhC28A',
                'Upper Trap Stretch': 'Ykf5xsPbcBs',
                'Neck Side Stretch': 'oDfFPy21T8g',
                'Chest Opener Stretch Seated': 'NffgsDZAX_0',
                'Shoulder Stretch (across body)': 'c4tORbLAHYk',
                'Calf Stretch (Wall/Desk)': '4dhR2ME1VsU',
                'Hamstring Stretch Standing': 'EgCE7oI56Mg',
            },
        },
    },
};
