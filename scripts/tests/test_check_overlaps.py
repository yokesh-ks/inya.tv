from scripts.check_overlaps import box_overlap, check_frame


def test_box_overlap_ratio_relative_to_first_box():
    a = (0.0, 0.0, 0.2, 0.2)
    b = (0.1, 0.1, 0.3, 0.3)
    assert 0.2 < box_overlap(a, b) < 0.3


def test_box_overlap_zero_when_disjoint():
    assert box_overlap((0, 0, 0.1, 0.1), (0.5, 0.5, 0.6, 0.6)) == 0.0


def test_label_over_face_marker_is_flagged():
    frame = {
        "elements": [
            {"label": "BRRR", "box": [0.1, 0.1, 0.2, 0.15]},
            {"label": "\u2693face:bird", "box": [0.12, 0.11, 0.18, 0.16]},
        ]
    }
    findings = check_frame(frame, "\u2693face:", "\u2693arm:", "\u2693subject:")
    assert len(findings) == 1
    assert "BRRR" in findings[0]


def test_arm_over_subject_marker_is_flagged():
    frame = {
        "elements": [
            {"label": "\u2693arm:keeper", "box": [0.5, 0.5, 0.6, 0.6]},
            {"label": "\u2693subject:bird", "box": [0.55, 0.52, 0.65, 0.62]},
        ]
    }
    findings = check_frame(frame, "\u2693face:", "\u2693arm:", "\u2693subject:")
    assert len(findings) == 1
    assert "subject" in findings[0]


def test_no_findings_when_nothing_overlaps():
    frame = {
        "elements": [
            {"label": "BRRR", "box": [0.0, 0.0, 0.1, 0.1]},
            {"label": "\u2693face:bird", "box": [0.8, 0.8, 0.9, 0.9]},
        ]
    }
    assert check_frame(frame, "\u2693face:", "\u2693arm:", "\u2693subject:") == []
