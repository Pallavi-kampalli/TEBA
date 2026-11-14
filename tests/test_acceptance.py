"""
Acceptance Test Suite Runner (AT-01 through AT-18)
"""

from backend.acceptance_suite import run_all_acceptance_tests


def test_all_18_acceptance_tests():
    report = run_all_acceptance_tests()
    assert report["total_tests"] == 18
    print(f"\n--- Acceptance Test Report ---")
    for r in report["results"]:
        status = "PASS" if r["passed"] else "FAIL"
        print(f"[{status}] {r['id']}: {r['name']} - {r['details']}")
    
    assert report["passed_tests"] == 18, f"Failed tests: {[r['id'] for r in report['results'] if not r['passed']]}"
    assert report["pass_rate_percent"] == 100.0
